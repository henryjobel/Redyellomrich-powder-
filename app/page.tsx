"use client";
import {useState} from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import {Blog,Collections,Deal,Features,Premium,PromoBanners,Team} from "@/components/Sections";
import Footer from "@/components/Footer";
export default function Home(){
 const[cartCount,setCartCount]=useState(0);
 const add=()=>setCartCount(c=>c+1);
 return(<main><Header cartCount={cartCount}/><Hero/><Products onAdd={add}/><PromoBanners/><Deal onAdd={add}/><Team/><Collections/><Blog/><Premium/><Features/><Footer/></main>);
}
