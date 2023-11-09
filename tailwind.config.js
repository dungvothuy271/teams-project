/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,tsx,ts}"],
  theme: {
    extend: {},
  },
  plugins: ["prettier-plugin-tailwindcss"],
  corePlugins: {
    preflight: false,  // 添加这一行
  },
}

