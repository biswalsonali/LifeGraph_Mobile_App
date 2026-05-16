import { useState, useEffect } from 'react'
import { getData, storeData } from '../lib/async-storage'

export const useAsyncStorage = (key: string, initialValue: string = '') => {
  const [value, setValue] = useState(initialValue)

  useEffect(() => {
    const load = async () => {
      const stored = await getData(key)
      if (stored !== null) setValue(stored)
    }
    load()
  }, [key])

  const setStoredValue = async (newValue: string) => {
    setValue(newValue)
    await storeData(key, newValue)
  }

  return [value, setStoredValue] as const
}