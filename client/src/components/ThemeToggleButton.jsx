import { useTheme } from '../themeContext.js'

// §6.10: the standalone screens have no account menu, so they carry their own
// toggle — otherwise a visitor stays stuck in light mode after signing in.
// The wording matches the account menu's own toggle (R128). The glyph is the
// same SVG pair the account menu uses: emoji render differently on every OS and
// read as decoration in an institutional interface.
export default function ThemeToggleButton({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const dark = theme === 'dark'

  return (
    <button type="button" className={'portal-theme-toggle' + (className ? ' ' + className : '')}
      aria-label={'Chuyển sang chế độ ' + (dark ? 'sáng' : 'tối')}
      onClick={toggleTheme}>
      {dark ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z" />
        </svg>
      )}
    </button>
  )
}
