// @ts-ignore-file
const defaultTheme = require('tailwindcss/defaultTheme');
const { nextui } = require("@nextui-org/react");
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}", "./src/**/*.{html,js,tsx,ts}",],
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
      colors: {
        P1: {
          DEFAULT: "#BF2649",
          bg: "#FFE4E4",
          bgHover: "#F5B5C2",
          bgActive: "#ED7C94",
          light: "#E64566",
          active: "#E64566"
        },
        P2: {
          DEFAULT: "#CC6424",
          bg: "#FFE4D4",
          bgHover: "#FFBD95",
          bgActive: "#FF9757",
          light: "#FF7D2D",
          active: "#FF7D2D"
        },
        P3: {
          DEFAULT: "#C89818",
          bg: "#FEF8E8",
          bgHover: "#FCDE8E",
          bgActive: "#FBCB4B",
          light: "#F7CE00",
          active: "#F7CE00"
        },
        P4: {
          DEFAULT: "#262626",
          bg: "#E5E5E5",
          bgHover: "#CACACA",
          bgActive: "#AEAEAE",
          light: "#CCCCCC",
          active: "#CCCCCC"
        },
        done: {
          DEFAULT: "#009444",
          bg: "#009444",
          bgHover: "#CACACA",
          bgActive: "#AEAEAE",
          light: "#00B955",
          active: "#CCCCCC"
        },
        primary: {
          DEFAULT: "#007AEB",
          bg: "#E5F1FD",
          bgHover: "#CCE4FB",
          bgActive: "#99C9F7"
        },
        normal: {
          DEFAULT: "#595959",
          bgHover: "#E5E5E5",
          bgActive: "#CCCCCC"

        }
      }
    },
  },
  plugins: ["prettier-plugin-tailwindcss",
    nextui({
      addCommonColors: false,
      themes: {},
    }),],
  corePlugins: {
    preflight: false,  // 添加这一行
  },
}

