// @ts-ignore-file
const defaultTheme = require('tailwindcss/defaultTheme')
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,tsx,ts}"],
  theme: {
    extend: {
      fontSize: {
        '24': '24px', // 直接设置为24px，也可以使用其他计算值
      },
      padding: {
        '24': '24px',
      },
      width: {
        '345': '345px', // 添加了一个宽度为345px的类
      },
    },
  },
  plugins: ["prettier-plugin-tailwindcss"],
  corePlugins: {
    preflight: false,  // 添加这一行
  },
}

