import { ref } from 'vue'

const theme = ref('light')

export function useTheme() {
  const setTheme = (newTheme) => {
    theme.value = newTheme
    localStorage.setItem('theme', newTheme)
  }

  const getTheme = () => theme.value

  return {
    theme,
    setTheme,
    getTheme
  }
}
