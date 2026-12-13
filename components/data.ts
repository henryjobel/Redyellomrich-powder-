export type Product={name:string;price:number;old?:number;cat:"seeds"|"masalas";sale?:boolean;img:string;hue:string;pos:string};
const H="/images/holud-gura.jpg", M="/images/morich-gura.jpg", SH="/images/spices-hero.jpg", BT="/images/spice-bowls-top.jpg", SD="/images/spices-dark.jpg", SP="/images/spice-spoons.jpg";
export const products:Product[]=[
 {name:"Black Cardamom",price:569,cat:"seeds",img:SH,hue:"sepia(.5) brightness(.75)",pos:"50% 50%"},
 {name:"Black Mustard",price:286,cat:"seeds",img:BT,hue:"grayscale(.7) brightness(.6)",pos:"20% 30%"},
 {name:"Pippali Pepper",price:629,old:700,cat:"seeds",sale:true,img:SD,hue:"sepia(.35) saturate(.7)",pos:"80% 40%"},
 {name:"Rosehip Berries",price:579,cat:"seeds",img:SP,hue:"saturate(1.5)",pos:"35% 75%"},
 {name:"Red Chilly",price:649,cat:"seeds",img:H,hue:"saturate(1.4) contrast(1.05)",pos:"65% 25%"},
 {name:"Star Anise",price:459,cat:"seeds",img:M,hue:"sepia(.6) brightness(.7)",pos:"50% 85%"},
 {name:"Green Peppercorn",price:389,cat:"seeds",img:SH,hue:"hue-rotate(55deg) saturate(.9)",pos:"15% 60%"},
 {name:"Fennel Seeds",price:329,cat:"seeds",img:BT,hue:"hue-rotate(35deg)",pos:"85% 70%"},
 {name:"Saffron",price:899,old:999,cat:"masalas",sale:true,img:SD,hue:"hue-rotate(-15deg) saturate(1.6)",pos:"50% 50%"},
 {name:"Turmeric Powder",price:249,cat:"masalas",img:SP,hue:"none",pos:"20% 30%"},
 {name:"Red Chilli Powder",price:279,cat:"masalas",img:H,hue:"none",pos:"80% 40%"},
 {name:"Cinnamon",price:419,cat:"masalas",img:M,hue:"sepia(.55) brightness(.8)",pos:"35% 75%"},
 {name:"Clove",price:499,cat:"masalas",img:SH,hue:"grayscale(.45) brightness(.65)",pos:"65% 25%"},
 {name:"Coriander",price:299,cat:"masalas",img:BT,hue:"hue-rotate(25deg) saturate(.85)",pos:"50% 85%"},
 {name:"Cumin Seeds",price:359,cat:"masalas",img:SD,hue:"sepia(.45) saturate(.8)",pos:"15% 60%"},
 {name:"Nutmeg",price:549,old:620,cat:"masalas",sale:true,img:SP,hue:"sepia(.5) brightness(.85)",pos:"85% 70%"},
];
export const team=[{name:"Ethelyn Hilaire",role:"CEO"},{name:"Timmy Bard",role:"Product Manager"},{name:"Willie Hagel",role:"Customer support"},{name:"Soraya Rolston",role:"Manager"}];
export const posts=[{title:"Black pepper powder",img:SD},{title:"The full cardamom",img:SP}];
