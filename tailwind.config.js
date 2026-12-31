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
        // nicht "paper" nennen: so heisst auch eine Farbe, der Schatten würde weiss
        zettel: '0 1px 2px rgba(10,15,50,.16), 0 8px 18px -12px rgba(10,15,50,.35)',
        lift: '0 2px 4px rgba(10,15,50,.14), 0 16px 26px -16px rgba(10,15,50,.45)',
      },
    },
  },
  plugins: [],
}
