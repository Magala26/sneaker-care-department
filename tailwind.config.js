import { createRequire } from "module";
const require = createRequire(import.meta.url);

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./home/**/*.{js,ts,jsx,tsx}",
    "./contact-page/**/*.{js,ts,jsx,tsx}",
    "./gallery-page/**/*.{js,ts,jsx,tsx}",
    "./newsletter/**/*.{js,ts,jsx,tsx}",
    "./services-page/**/*.{js,ts,jsx,tsx}",
    "./not-found-page/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@relume_io/relume-ui/dist/**/*.{js,ts,jsx,tsx}",
  ],
  presets: [require("@relume_io/relume-tailwind")],
};
