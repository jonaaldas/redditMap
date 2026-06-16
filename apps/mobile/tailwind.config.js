/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        fog: "#f8fafc",
        reddit: "#ff4500",
      },
      fontFamily: {
        rounded: ["SF Pro Rounded", "ui-rounded", "system-ui"],
      },
    },
  },
  plugins: [],
};
