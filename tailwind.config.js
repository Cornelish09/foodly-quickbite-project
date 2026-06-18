/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", 
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      // 1. TAMBAHKAN INI: Agar font 'Red Hat Text' terbaca di semua device
      fontFamily: {
        sans: ['var(--font-red-hat)', 'sans-serif'],
        'red-hat': ['var(--font-red-hat)', 'sans-serif'],
      },
      colors: {
        "grey-white": "#fff",
        "green-green-500": "#0c9f3e",
        "grey-grey-900": "#212121",
        "grey-grey-600": "#757575",
        "grey-grey-700": "#616161",
        "grey-grey-800": "#424242",
        "grey-grey-200": "#eee",
        "grey-grey-300": "#e0e0e0",
        "foundation-red-red-500": "#d42323",
        "root-grey-grey-500": "#9e9e9e",
      },
    },
  },
  // 2. REVISI INI: Ubah preflight jadi true (hapus barisnya saja)
  // preflight: false sering bikin layout berantakan/font tidak mau berubah
};