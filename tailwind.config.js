export default {
  darkMode: 'class',
  content: ['./index.html', './*.html', './src/**/*.{js,ts}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        background: 'var(--color-bg)',
        text: 'var(--color-text)',
        card: 'var(--color-card)',
        border: 'var(--color-border)'
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.25rem'
      }
    }
  },
  plugins: []
}
