import { useEffect, useState } from 'react'

export enum ThemeEnum {
  dark = 'dark',
  light = 'light',
}

export const useTheme = (): {
  theme: string
  setTheme: (theme: ThemeEnum) => void
} => {
  const [theme, setTheme] = useState<ThemeEnum>(ThemeEnum.light)

  useEffect(() => {
    const htmlElement = document.getElementsByTagName('html')[0]
    htmlElement.classList.remove(ThemeEnum.dark, ThemeEnum.light)
    htmlElement.classList.add(theme)
  }, [theme])

  return { theme, setTheme }
}
