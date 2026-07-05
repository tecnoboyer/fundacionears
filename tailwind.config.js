// tailwind.config.js
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'ark-blue': '#1a365d',
        'new-earth': '#f94428',
        'olive-branch': '#8a9a5b'
      },
    },
  },
  plugins: [],
}