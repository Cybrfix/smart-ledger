/** Tailwind config for Smart Ledger Android (www/).
 * Replicates the inline `tailwind.config` from the v3.8 web index.html
 * (darkMode 'class' + dark colour extensions) so the compiled CSS
 * matches the web app exactly. Content is the app's own index.html,
 * including the classes built inside inline JS templates.
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  darkMode: 'class',
  content: ['./www/index.html'],
  theme: {
    extend: {
      colors: {
        darkBg: '#0b1120',
        darkCard: '#151e32',
        darkBorder: '#1e293b',
      },
    },
  },
  plugins: [],
};
