module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  safelist: ["md:w-2/3", "md:w-1/3", "md:w-1/6", "md:w-1/4", "md:w-2/4", "md:w-3/4"],
  // darkMode: false, // or 'media' or 'class'
  theme: {
    grayscale: {
      50: "50%",
    },
    fontSize: {
      xs: ".70rem",
      sm: ".80rem",
      tiny: ".80rem",
      base: "0.90rem",
      lg: "1.110rem",
      xl: "1.20rem",
      "2xl": "1.45rem",
      "3xl": "1.865rem",
      "4xl": "2.25rem",
      "5xl": "3rem",
      "6xl": "4rem",
      "7xl": "5rem",
    },
    extend: {
      backgroundImage: {
        "auth-poster": "url('/assets/auth.jpeg')",
        "sustain-poster":
          "url('https://cdn-a.william-reed.com/var/wrbm_gb_food_pharma/storage/images/publications/cosmetics/cosmeticsdesign-asia.com/headlines/business-financial/india-s-lotus-herbals-eyes-opportunities-in-ayurveda-space-with-acquisition-of-soultree/11754033-1-eng-GB/India-s-Lotus-Herbals-eyes-opportunities-in-Ayurveda-space-with-acquisition-of-SoulTree.jpg')",
      },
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
      colors: {
        cream: "#fffcfa",
        primary: "#277BC0",
      },
    },
  },
  variants: {
    extend: {},
  },
  plugins: [],
};
