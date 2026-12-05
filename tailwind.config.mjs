/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        atelier: {
          ivory: '#FAF7F2',
          cream: '#F3EDE3',
          sand: '#E6DFD3',
          espresso: '#1A1614',
          charcoal: '#241E1B',
          taupe: '#5E564E',
          gold: '#A67C37',
          'gold-light': '#C69E57',
          'gold-dark': '#856022',
          sage: '#3F5E4D',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
