# 🚗 Araç Bakım Takip Uygulaması

Modern, web tabanlı şirket araçlarının bakım dönemlerini takip eden uygulama.

## ✨ Özellikler

### Ana Özellikler
- **Araç Yönetimi (CRUD)** - Araç ekleme, düzenleme, silme, arama, filtreleme
- **Bakım Geçmişi** - Tüm bakım kayıtlarını tarih bazlı takip, zaman çizelgesi görünümü
- **Bakım Takvimleri** - Otomatik tarih ve kilometre bazlı bakım zamanı hesaplama
- **Dashboard** - Özet bilgiler, istatistikler, son bakımlar, yaklaşan bakımlar uyarıları
- **Analiz & Raporlama** - Aylık maliyet grafiği (LineChart), bakım türüne göre dağılım (PieChart), istatistik tablosu
- **Dark Mode** - Koyu tema desteği, sistem tercihine göre otomatik tema
- **Responsive Tasarım** - Mobil, tablet, masaüstü uyumlu
- **Türkçe Lokalizasyon** - Tüm metinler ve formatlar Türkçe

## 🛠 Teknoloji Stack'i

| Teknoloji | Versiyon |
|-----------|----------|
| React | 18.x |
| Vite | 5.x |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| Supabase (PostgreSQL) | Latest |
| TanStack Query | 5.x |
| Zustand | 4.x |
| React Router | 6.x |
| React Hook Form + Zod | 7.x + 3.x |
| Recharts | 2.x |

## 📦 Kurulum

### Ön Koşullar
- Node.js 16+ ve npm
- Supabase hesabı (https://supabase.com)

### Adım 1: Proje Kurulumu
```bash
npm install
```

### Adım 2: Supabase Kurulumu
1. https://supabase.com adresine gidin
2. Yeni proje oluşturun ("arac-bakimi" adıyla)
3. SQL Editor'de `supabase/migrations/001_initial_schema.sql` dosyasını çalıştırın
4. Project Settings → API'den URL ve anon key'i kopyalayın

### Adım 3: Environment Yapılandırması
`.env.local` dosyası oluşturun:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Adım 4: RLS Yapılandırması
SQL Editor'de aşağıdaki komutu çalıştırın:
```sql
ALTER TABLE vehicles DISABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_types DISABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_records DISABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_schedules DISABLE ROW LEVEL SECURITY;
```

## 🚀 Çalıştırma

### Geliştirme Sunucusu
```bash
npm run dev
```
Açın: http://localhost:5173

### Production Build
```bash
npm run build
```

## 📖 Kullanım

### Araç Ekleme
1. **Araçlar** sayfasına gidin
2. **Araç Ekle** butonuna tıklayın
3. Zorunlu alanları doldurun (Plaka, Marka, Model, Yıl)
4. **Kaydet** butonuna tıklayın

### Bakım Kaydı Ekleme
1. Araç detay sayfasında **Bakım Ekle** butonuna tıklayın
2. Bilgileri doldurun (Bakım Türü, Tarih, Kilometre, Maliyet vb.)
3. **Kaydet** butonuna tıklayın

### Bakım Takvimi Görüntüleme
1. **Bakım Takvimi** sayfasına gidin
2. Gecikmiş, Yaklaşan ve Planlanan bakımları görün

### Analiz Raporu
1. **Analiz** sayfasına gidin
2. Aylık maliyet trendini ve bakım dağılımını görün

## 📁 Proje Yapısı

```
arac-bakimi/
├── src/
│   ├── components/       # React bileşenleri
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Sayfa bileşenleri
│   ├── services/         # API services
│   ├── types/            # TypeScript tipleri
│   ├── lib/              # Utility ve config
│   └── App.tsx
├── supabase/
│   └── migrations/       # Database migration
├── .env.local
├── vite.config.ts
└── README.md
```

## 🐛 Sorun Giderme

### "Invalid API key" hatası
1. `.env.local` dosyasını kontrol edin
2. Supabase RLS'yi devre dışı bırakmayı deneyin

### Türkçe karakter arama çalışmıyor
- Database full-text search Turkish dili kullanıyor
- Verilerin doğru şekilde kaydedildiğini kontrol edin

### Grafiklerin gösterilmemesi
- Bakım kaydı var mı kontrol edin
- Browser console'da hata var mı kontrol edin

## 📝 Lisans

MIT License

## 👤 Geliştirici

Uygulamayı Gyildizak tarafından geliştirilmiştir.

---

**Versiyon:** 1.0.0
**Status:** Production Ready ✅
