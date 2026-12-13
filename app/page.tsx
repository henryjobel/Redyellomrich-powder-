"use client";
import {useState} from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Overlays from "@/components/Overlays";
import {Blog,Features,Flavors,Gallery,HealthyHerbs,Offer50,Selected,Team} from "@/components/Sections";
import Footer from "@/components/Footer";
export default function Home(){
 const[cartCount,setCartCount]=useState(0);
 const add=()=>setCartCount(c=>c+1);
 return(<main className="relative"><Header cartCount={cartCount}/><Hero/><Products onAdd={add}/><HealthyHerbs/><Flavors/><Selected/><Offer50/><Team/><Gallery/><Blog/><Features/><Footer/><Overlays/></main>);
}
