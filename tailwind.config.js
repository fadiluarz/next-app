// tailwind.config.js
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#004745',       // your theme primary color
        secondary: '#017672',     // your theme secondary color
        background: '#ffffff',    // background color
        accent: '#ffffff',    // background color
        'theme-text': '#004745',  // optional extra color
      },
      fontFamily: {
        sans: ['"Nata Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
