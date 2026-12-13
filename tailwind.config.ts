import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { brand:{DEFAULT:"#f4a300",dark:"#d98e00"}, brown:{DEFAULT:"#a64b00",dark:"#7c3600"}, ink:"#292929", cream:"#fdf6e9" },
    fontFamily: { display:["Chewy","cursive"], body:["Poppins","system-ui","sans-serif"] },
    boxShadow:{card:"0 8px 30px rgba(0,0,0,.08)"}
  }},
  plugins: [],
};
export default config;
