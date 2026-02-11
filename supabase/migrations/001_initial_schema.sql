-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable text search with Turkish support
CREATE EXTENSION IF NOT EXISTS unaccent;

-- AUTO-UPDATE TRIGGER FUNCTION (shared by all tables)
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- VEHICLES TABLE
-- ============================================================================

CREATE TABLE vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Vehicle Identity
  license_plate VARCHAR(20) NOT NULL UNIQUE,
  make VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  year INTEGER NOT NULL,
  vin VARCHAR(17),

  -- Current Status
  current_mileage INTEGER NOT NULL DEFAULT 0,
  purchase_date DATE,
  color VARCHAR(50),

  -- Additional Info
  notes TEXT,
  avatar_url TEXT,

  -- Metadata
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- Full-text search (Turkish)
  search_vector TSVECTOR GENERATED ALWAYS AS (
    to_tsvector('turkish',
      coalesce(license_plate, '') || ' ' ||
      coalesce(make, '') || ' ' ||
      coalesce(model, '')
    )
  ) STORED
);

-- Indexes for vehicles
CREATE INDEX idx_vehicles_license_plate ON vehicles(license_plate);
CREATE INDEX idx_vehicles_is_active ON vehicles(is_active);
CREATE INDEX idx_vehicles_search_vector ON vehicles USING GIN(search_vector);
CREATE INDEX idx_vehicles_created_at ON vehicles(created_at DESC);

-- Auto-update trigger for vehicles
CREATE TRIGGER update_vehicles_updated_at
  BEFORE UPDATE ON vehicles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- MAINTENANCE TYPES TABLE
-- ============================================================================

CREATE TABLE maintenance_types (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL,
  description TEXT,
  color VARCHAR(7) DEFAULT '#3B82F6',

  -- Interval Configuration
  interval_type VARCHAR(20) CHECK (interval_type IN ('km', 'time', 'both', 'none')),
  interval_km INTEGER,
  interval_months INTEGER,

  -- System vs. User-defined
  is_system BOOLEAN DEFAULT FALSE,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_maintenance_types_name ON maintenance_types(name);

-- Seed data: System Maintenance Types (Turkish)
INSERT INTO maintenance_types (name, description, color, interval_type, interval_km, interval_months, is_system) VALUES
('Yağ Değişimi', 'Motor yağı ve filtre değişimi', '#F59E0B', 'both', 10000, 6, true),
('Filtre Değişimi', 'Hava, yakıt ve kabin filtresi', '#10B981', 'km', 20000, null, true),
('Fren Kontrolü', 'Fren balataları ve diskleri', '#EF4444', 'both', 30000, 12, true),
('Lastik Rotasyonu', 'Lastik pozisyon değişimi', '#8B5CF6', 'km', 10000, null, true),
('Akü Kontrolü', 'Akü durumu kontrolü', '#EC4899', 'time', null, 12, true),
('Klima Bakımı', 'Klima gazı ve filtre', '#06B6D4', 'time', null, 12, true),
('Triger Değişimi', 'Triger kayışı değişimi', '#DC2626', 'both', 80000, 48, true),
('Genel Bakım', 'Periyodik genel bakım', '#6366F1', 'both', 15000, 12, true);

-- ============================================================================
-- MAINTENANCE RECORDS TABLE
-- ============================================================================

CREATE TABLE maintenance_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  maintenance_type_id UUID NOT NULL REFERENCES maintenance_types(id) ON DELETE RESTRICT,

  -- Record Details
  date DATE NOT NULL,
  mileage INTEGER NOT NULL,
  cost DECIMAL(10, 2),
  service_provider VARCHAR(255),
  invoice_number VARCHAR(100),
  notes TEXT,

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for maintenance_records
CREATE INDEX idx_maintenance_records_vehicle ON maintenance_records(vehicle_id);
CREATE INDEX idx_maintenance_records_type ON maintenance_records(maintenance_type_id);
CREATE INDEX idx_maintenance_records_date ON maintenance_records(date DESC);
CREATE INDEX idx_maintenance_records_vehicle_date ON maintenance_records(vehicle_id, date DESC);

-- Auto-update trigger for maintenance_records
CREATE TRIGGER update_maintenance_records_updated_at
  BEFORE UPDATE ON maintenance_records
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- MAINTENANCE SCHEDULES TABLE
-- ============================================================================

CREATE TABLE maintenance_schedules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  maintenance_type_id UUID NOT NULL REFERENCES maintenance_types(id) ON DELETE CASCADE,

  -- Last maintenance info
  last_maintenance_date DATE,
  last_maintenance_mileage INTEGER,

  -- Next maintenance calculation
  next_due_date DATE,
  next_due_mileage INTEGER,

  -- Metadata
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),

  -- Unique constraint: one schedule per vehicle per maintenance type
  UNIQUE(vehicle_id, maintenance_type_id)
);

-- Indexes for maintenance_schedules
CREATE INDEX idx_maintenance_schedules_vehicle ON maintenance_schedules(vehicle_id);
CREATE INDEX idx_maintenance_schedules_next_due_date ON maintenance_schedules(next_due_date);

-- Auto-update trigger for maintenance_schedules
CREATE TRIGGER update_maintenance_schedules_updated_at
  BEFORE UPDATE ON maintenance_schedules
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================================================
-- TRIGGER: Update maintenance schedule after new record insertion
-- ============================================================================

CREATE OR REPLACE FUNCTION update_schedule_after_maintenance()
RETURNS TRIGGER AS $$
DECLARE
  v_maintenance_type maintenance_types%ROWTYPE;
  v_next_due_date DATE;
  v_next_due_mileage INTEGER;
BEGIN
  -- Get maintenance type info
  SELECT * INTO v_maintenance_type
  FROM maintenance_types
  WHERE id = NEW.maintenance_type_id;

  -- Calculate next due date and mileage
  v_next_due_date := NULL;
  v_next_due_mileage := NULL;

  -- Calculate next due date if interval includes time
  IF v_maintenance_type.interval_type IN ('time', 'both') AND v_maintenance_type.interval_months IS NOT NULL THEN
    v_next_due_date := NEW.date + (v_maintenance_type.interval_months || ' months')::INTERVAL;
  END IF;

  -- Calculate next due mileage if interval includes km
  IF v_maintenance_type.interval_type IN ('km', 'both') AND v_maintenance_type.interval_km IS NOT NULL THEN
    v_next_due_mileage := NEW.mileage + v_maintenance_type.interval_km;
  END IF;

  -- Upsert schedule record
  INSERT INTO maintenance_schedules (
    vehicle_id,
    maintenance_type_id,
    last_maintenance_date,
    last_maintenance_mileage,
    next_due_date,
    next_due_mileage
  ) VALUES (
    NEW.vehicle_id,
    NEW.maintenance_type_id,
    NEW.date,
    NEW.mileage,
    v_next_due_date,
    v_next_due_mileage
  )
  ON CONFLICT (vehicle_id, maintenance_type_id) DO UPDATE SET
    last_maintenance_date = NEW.date,
    last_maintenance_mileage = NEW.mileage,
    next_due_date = v_next_due_date,
    next_due_mileage = v_next_due_mileage,
    updated_at = NOW();

  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_schedule_after_maintenance
  AFTER INSERT ON maintenance_records
  FOR EACH ROW
  EXECUTE FUNCTION update_schedule_after_maintenance();

-- ============================================================================
-- INITIAL SCHEDULES FOR SYSTEM MAINTENANCE TYPES
-- ============================================================================
-- This trigger creates initial empty schedules when a vehicle is created
-- so users see all available maintenance types they can track

CREATE OR REPLACE FUNCTION create_initial_schedules()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO maintenance_schedules (vehicle_id, maintenance_type_id)
  SELECT NEW.id, id FROM maintenance_types WHERE is_system = true;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_create_initial_schedules
  AFTER INSERT ON vehicles
  FOR EACH ROW
  EXECUTE FUNCTION create_initial_schedules();
