/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Jubla-Blau bleibt Primärfarbe (Navbar, CTAs, Akzente)
        primary: {
          DEFAULT: '#2D3491',
          dark: '#232a75',
          light: '#3d46b0',
        },
        // Waldgrün – Natur erleben
        secondary: {
          DEFAULT: '#4A7C59',
          dark: '#3a6248',
          light: '#6b9a79',
        },
        // Blauring-Pink – sparsam als energiegeladener Highlight
        accent: {
          DEFAULT: '#E6007E',
          dark: '#b8005f',
          light: '#ff1a8c',
        },
        // Erdbraun / Ockergelb – warmer Naturton
        earth: {
          DEFAULT: '#C8873A',
          dark: '#a66f2c',
          light: '#d9a35f',
        },
        // Waldgrün-Alias (für sprechende Klassennamen)
        forest: {
          DEFAULT: '#4A7C59',
          dark: '#3a6248',
          light: '#6b9a79',
        },
        jubla: {
          // kein reines Weiss mehr – warmes Creme als Grundton
          bg: '#F5F0E8',
          cream: '#F5F0E8',
          sand: '#EFE7D6',
          dark: '#2B2620',   // warmes Fast-Schwarz statt kühlem Grau
          light: '#EFE7D6',  // Sektions-Hintergrund jetzt warmer Sand
          gray: '#7A6E60',   // warmes Taupe statt kaltem Grau
        }
      },
      fontFamily: {
        heading: ['"Baloo 2"', 'cursive'],
        body: ['Nunito', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'scroll-bounce': 'scrollBounce 2s ease-in-out infinite',
        'flicker': 'flicker 3s ease-in-out infinite',
        'wiggle': 'wiggle 0.4s ease-in-out',
        'wiggle-slow': 'wiggle 2.5s ease-in-out infinite',
      },
      keyframes: {
        wiggle: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        scrollBounce: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '1' },
          '50%': { transform: 'translateY(8px)', opacity: '0.5' },
        },
        // sanftes Lagerfeuer-Glimmen
        flicker: {
          '0%, 100%': { opacity: '0.85', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
      },
      backgroundImage: {
        'gradient-jubla': 'linear-gradient(135deg, #2D3491 0%, #4A7C59 100%)',
        'gradient-sun': 'linear-gradient(135deg, #C8873A 0%, #E6007E 100%)',
        'gradient-forest': 'linear-gradient(135deg, #4A7C59 0%, #2D3491 100%)',
        'gradient-dark': 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.8) 100%)',
        // subtile Papier-/Naturtextur als Overlay nutzbar
        'paper': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.4'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'jubla': '0 18px 50px rgba(45, 52, 145, 0.16)',
        'jubla-lg': '0 28px 70px rgba(45, 52, 145, 0.24)',
        'warm': '0 14px 40px rgba(200, 135, 58, 0.22)',
        'accent': '0 10px 40px rgba(230, 0, 126, 0.28)',
        'campfire': '0 0 60px rgba(200, 135, 58, 0.35)',
        // handgemachte, harte Offset-Schatten (wie aufgeklebt)
        'sticker': '5px 5px 0px rgba(43, 38, 32, 0.14)',
        'sticker-lg': '8px 8px 0px rgba(43, 38, 32, 0.16)',
        'sticker-blue': '6px 6px 0px #2D3491',
        'sticker-green': '6px 6px 0px #4A7C59',
        'sticker-earth': '6px 6px 0px #C8873A',
        'sticker-pink': '6px 6px 0px #E6007E',
      },
      borderRadius: {
        'blob': '2rem 2.5rem 2rem 2.5rem',
      },
    },
  },
  plugins: [],
}
