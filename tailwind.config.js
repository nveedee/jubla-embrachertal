/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Jubla-Farben (Blautöne = Ebenen der Jubla-Welt-Grafik)
        ink: '#273583',      // Jubla-Dunkelblau
        azure: '#0275B8',    // Jubla-Mittelblau
        sky: '#66B1E3',      // Jubla-Hellblau
        mist: '#D6ECF9',
        marker: '#0275B8',   // Akzentschrift (blau)
        pink: '#E6007E',     // nur für den Anmelde-Knopf
        blush: '#D6ECF9',
        pencil: '#3F4356',
        paper: '#FDFCF8',
      },
      fontFamily: {
        title: ['"Caveat Brush"', 'cursive'],
        hand: ['Caveat', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      boxShadow: {
        paper: '0 1px 2px rgba(60,45,20,.18), 0 10px 24px -10px rgba(60,45,20,.35)',
        lift: '0 2px 4px rgba(60,45,20,.16), 0 22px 34px -14px rgba(60,45,20,.45)',
      },
    },
  },
  plugins: [],
}
