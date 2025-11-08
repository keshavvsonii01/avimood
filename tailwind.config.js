/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        softPink: '#FFDCDC',
        peachCream: '#FFF2EB',
        paleAmber: '#FFE8CD',
      },
    },
  },
  plugins: [],
};
