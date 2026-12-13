import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { brand:{DEFAULT:"#108474",dark:"#0b6557",light:"#e6f4f1"}, accent:{DEFAULT:"#f4b323",dark:"#d99a0b"}, ink:"#292929", muted:"#545454", cream:"#fdf6e9" },
    fontFamily: { display:["Poppins","system-ui","sans-serif"], body:["Poppins","system-ui","sans-serif"] },
    boxShadow:{card:"0 10px 30px rgba(41,41,41,.08)",lift:"0 18px 40px rgba(16,132,116,.18)"}
  }},
  plugins: [],
};
export default config;
