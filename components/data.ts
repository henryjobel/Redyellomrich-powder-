export type Product={name:string;price:number;old?:number;cat:"seeds"|"masalas";sale?:boolean;img:string;hue:string};
const H="/images/holud-gura.jpg", M="/images/morich-gura.jpg";
export const products:Product[]=[
 {name:"Black Cardamom",price:569,cat:"seeds",img:M,hue:"sepia(.5) brightness(.75)"},
 {name:"Black Mustard",price:286,cat:"seeds",img:H,hue:"grayscale(.7) brightness(.6)"},
 {name:"Pippali Pepper",price:629,old:700,cat:"seeds",sale:true,img:H,hue:"sepia(.35) saturate(.7)"},
 {name:"Rosehip Berries",price:579,cat:"seeds",img:M,hue:"saturate(1.5)"},
 {name:"Red Chilly",price:649,cat:"seeds",img:M,hue:"saturate(1.4) contrast(1.05)"},
 {name:"Star Anise",price:459,cat:"seeds",img:M,hue:"sepia(.6) brightness(.7)"},
 {name:"Green Peppercorn",price:389,cat:"seeds",img:H,hue:"hue-rotate(55deg) saturate(.9)"},
 {name:"Fennel Seeds",price:329,cat:"seeds",img:H,hue:"hue-rotate(35deg)"},
 {name:"Saffron",price:899,old:999,cat:"masalas",sale:true,img:M,hue:"hue-rotate(-15deg) saturate(1.6)"},
 {name:"Turmeric Powder",price:249,cat:"masalas",img:H,hue:"none"},
 {name:"Red Chilli Powder",price:279,cat:"masalas",img:M,hue:"none"},
 {name:"Cinnamon",price:419,cat:"masalas",img:M,hue:"sepia(.55) brightness(.8)"},
 {name:"Clove",price:499,cat:"masalas",img:M,hue:"grayscale(.45) brightness(.65)"},
 {name:"Coriander",price:299,cat:"masalas",img:H,hue:"hue-rotate(25deg) saturate(.85)"},
 {name:"Cumin Seeds",price:359,cat:"masalas",img:H,hue:"sepia(.45) saturate(.8)"},
 {name:"Nutmeg",price:549,old:620,cat:"masalas",sale:true,img:H,hue:"sepia(.5) brightness(.85)"},
];
export const team=[{name:"Ethelyn Hilaire",role:"CEO"},{name:"Timmy Bard",role:"Product Manager"},{name:"Willie Hagel",role:"Customer support"},{name:"Soraya Rolston",role:"Manager"}];
export const posts=[{title:"Black pepper powder",img:M},{title:"The full cardamom",img:H}];
