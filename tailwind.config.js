module.exports = {
  purge: ['./pages/**/*.html', './components/**/*.html'],
  darkMode: false, // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        // Custom colors can be added here
      },
      spacing: {
        // Custom spacing values can be added here
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};