import { useEffect, useState } from 'react'

/**
 * Debounce hook - delays updating a value until after specified delay
 * Useful for search inputs, form validation, etc.
 */
export function useDebounce<T>(value: T, delayMs: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    // Set up the timeout
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delayMs)

    // Clear timeout if value changes before delay expires
    return () => clearTimeout(handler)
  }, [value, delayMs])

  return debouncedValue
}
