import { StyleSheet } from 'react-native'
import { THEME } from '../constants/themes'

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.colors.background,
  },
  text: {
    color: THEME.colors.text,
    fontSize: THEME.typography.fontSize.medium,
  },
  button: {
    backgroundColor: THEME.colors.primary,
    padding: THEME.spacing.medium,
    borderRadius: 8,
  },
  buttonText: {
    color: THEME.colors.background,
    textAlign: 'center',
  },
})