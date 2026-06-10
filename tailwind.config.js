/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/flowbite-react/lib/esm/**/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        // sans: ['Mulish', 'Roboto', 'sans-serif'], // Mulish is now the default
        mulish: ['Mulish', 'sans-serif'], 
      },
      colors: {
        'myc': {
          100: '#edebe7',
          200: '#3effc0',
          300: '#008f83',
          400: '#035c67',
          500: '#002f32',
          600: '#dafa87',
          700: '#90b9ff',
          800: '#e88789',
          900: '#ea5353',
        },
      },
      extend: {
        colors: {
          'primary': '#008f83',
        },
      },
    },
  },
  
  plugins: [
    require('daisyui'),
    // require('flowbite/plugin')
  ],

  daisyui: {
    themes: [
      "light",
      "dark",
      "cupcake",
      "emerald",
      "corporate",
      "synthwave",
      "dracula",
      "nord",
    ],
  },

}