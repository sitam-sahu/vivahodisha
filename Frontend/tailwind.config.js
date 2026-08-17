/** @type {import('tailwindcss').Config} */
export default {

  darkMode: "class",

  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {

    extend: {

      fontFamily: {

        playfair: ['"Playfair Display"', 'serif'],

        poppins: ['"Poppins"', 'sans-serif'],

      },

      colors: {

        primary: "#800020",

        gold: "#E6BE8A",

        dark: "#0F0F0F",

        light: "#FFF8F3",

      },

      letterSpacing: {

        luxury: "0.05em",

      },

      borderRadius: {

        xl2: "20px",

        xl3: "24px",

        xl4: "32px",

      },

      boxShadow: {

        luxury: "0 20px 60px rgba(0,0,0,0.35)",

      },

    },

  },

  plugins: [],

};