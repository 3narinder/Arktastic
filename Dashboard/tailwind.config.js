const colors = require("tailwindcss/colors");

module.exports = {
  purge: {
    content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    options: {
      safelist: [
        "mt-11",
        "mt-12",
        "mt-14",
        "mt-16",
        "mt-20",
        "mt-24",
        "mt-28",
        "mt-32",
        "mt-36",
        "mt-40",
        "mb-11",
        "mb-12",
        "mb-14",
        "mb-16",
        "mb-20",
        "mb-24",
        "mb-28",
        "mb-32",
        "mb-36",
        "mb-40",
      ],
    },
  },
  darkMode: false, // or 'media' or 'class'
  theme: {
    fontFamily: {
      sans: ['"Roboto"', "sans"],
      // serif: ['""', "sans-serif"],
      serif: ['"Raleway"', "sans-serif"],
      // sans: ['"Lato"', "sans"],
      // sans: ['"Quicksand"', "sans"],
      // font-family: 'Quicksand', sans-serif;
      // font-family: 'Lato', sans-serif;
      // font-family: 'Source Sans Pro', sans-serif;
    },
    extend: {
      colors: {
        // primary: "#F67280",
        // primaryLight: "#f7828f",
        cream: "#fffcfa",
        primary: "#277BC0",
        primaryLight: "#5399d3",
        secondary: "#4b5fa0",
        secondaryLight: "#5f73b4",
        font: "#355C7D",
        teal: colors.teal,
        sky: colors.sky,
        rose: colors.rose,
        orange: colors.orange,
        amber: colors.amber,
      },
      fontSize: {
        xxs: "0.65rem",
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: ["@tailwindcss/custom-forms"],
};
