import type { Config } from "tailwindcss";
export default { content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"], theme:{extend:{colors:{ink:"#120a05",cream:"#fff6e8",turmeric:"#f5a400",chili:"#d92b1f",leaf:"#3f7d2c"},fontFamily:{display:["Chewy","cursive"],body:["Poppins","sans-serif"]}}}, plugins:[] } satisfies Config;
