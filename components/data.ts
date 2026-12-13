export type Product={id:number;name:string;category:"seeds"|"masalas";price:number;oldPrice?:number;rating:number;img:string;pos:string;filter:string;tag?:string};
const H="/images/holud-gura.jpg",M="/images/morich-gura.jpg";
export const products:Product[]=[
{id:1,name:"Black Cardamom",category:"seeds",price:569,rating:5,img:H,pos:"70% 30%",filter:"sepia(.6) brightness(.75)"},
{id:2,name:"Black Mustard",category:"seeds",price:286,rating:4,img:M,pos:"30% 70%",filter:"grayscale(.5) brightness(.7)"},
{id:3,name:"Pippali Pepper",category:"masalas",price:629,oldPrice:700,rating:5,img:M,pos:"60% 40%",filter:"sepia(.4)",tag:"Sale"},
{id:4,name:"Rosehip Berries",category:"seeds",price:579,rating:4,img:M,pos:"40% 30%",filter:"hue-rotate(-15deg) saturate(1.3)"},
{id:5,name:"Red Chilly",category:"masalas",price:649,rating:5,img:M,pos:"50% 50%",filter:"saturate(1.4)"},
{id:6,name:"Star Anise",category:"masalas",price:299,rating:5,img:H,pos:"30% 60%",filter:"sepia(.8) brightness(.8)"},
{id:7,name:"Green Peppercorn",category:"seeds",price:759,rating:4,img:H,pos:"60% 70%",filter:"hue-rotate(55deg) saturate(1.2)"},
{id:8,name:"Saffron",category:"masalas",price:489,oldPrice:700,rating:5,img:H,pos:"50% 40%",filter:"saturate(1.5)",tag:"Sale"},
{id:9,name:"Black Sesame",category:"seeds",price:795,oldPrice:800,rating:4,img:H,pos:"20% 40%",filter:"grayscale(.7) brightness(.8)",tag:"Sale"},
{id:10,name:"Fennel Seeds",category:"seeds",price:489,rating:5,img:H,pos:"80% 60%",filter:"hue-rotate(40deg)"},
{id:11,name:"Cubeb Pepper",category:"seeds",price:298,rating:4,img:M,pos:"70% 60%",filter:"sepia(.5) brightness(.85)"},
{id:12,name:"White Mustard",category:"seeds",price:529,rating:4,img:H,pos:"40% 80%",filter:"brightness(1.15) sepia(.3)"},
{id:13,name:"Barberry",category:"seeds",price:286,rating:5,img:M,pos:"20% 20%",filter:"hue-rotate(-25deg)"},
{id:14,name:"Fenugreek Dal",category:"masalas",price:129,oldPrice:900,rating:4,img:H,pos:"65% 25%",filter:"sepia(.3)",tag:"Sale"},
{id:15,name:"Pimento",category:"masalas",price:629,oldPrice:700,rating:5,img:M,pos:"85% 45%",filter:"sepia(.6)",tag:"Sale"},
{id:16,name:"Nutmeg",category:"masalas",price:199,oldPrice:405,rating:5,img:H,pos:"35% 35%",filter:"sepia(.7) brightness(.9)",tag:"Sale"},
{id:17,name:"Sesame Seeds",category:"seeds",price:289,rating:4,img:H,pos:"55% 85%",filter:"brightness(1.1)"},
{id:18,name:"Red Paprika",category:"masalas",price:969,oldPrice:1000,rating:5,img:M,pos:"45% 65%",filter:"saturate(1.2) brightness(1.05)",tag:"Sale"},
{id:19,name:"Dill Seeds",category:"seeds",price:289,rating:4,img:H,pos:"75% 75%",filter:"hue-rotate(65deg)"},
{id:20,name:"Coriander",category:"seeds",price:197,oldPrice:300,rating:5,img:H,pos:"25% 55%",filter:"hue-rotate(30deg) sepia(.3)",tag:"Sale"},
];
export const team=[
{name:"Ethelyn Hilaire",role:"CEO",initials:"EH",color:"bg-rose-100 text-rose-700"},
{name:"Timmy Bard",role:"Product Manager",initials:"TB",color:"bg-amber-100 text-amber-700"},
{name:"Willie Hagel",role:"Customer support",initials:"WH",color:"bg-emerald-100 text-emerald-700"},
{name:"Soraya Rolston",role:"Manager",initials:"SR",color:"bg-sky-100 text-sky-700"}];
export const posts=[
{title:"Black pepper powder",date:"November 13, 2018",author:"Ram M",comments:6,excerpt:"Freshly ground pepper, storage tips and simple ways to lift everyday dishes.",img:M,filter:"grayscale(.4) brightness(.85)"},
{title:"The full cardamom",date:"November 13, 2018",author:"Ram M",comments:2,excerpt:"Why whole pods keep their aroma longer, and how to use them in tea and rice.",img:H,filter:"hue-rotate(35deg)"}];
