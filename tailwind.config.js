/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.html"], // fixed the typo from "*html"
  theme: {
    container: {
      center: true,     // center the container
      padding: '0rem',  // no padding inside container
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1100px',    // smaller than your screen (1286px) to create side margins
        '2xl': '1290px',
      },
    },
    extend: {},
  },
  plugins: [],
}
