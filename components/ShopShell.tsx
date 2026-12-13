import Link from "next/link";
import type {ReactNode} from "react";
import Header from "./Header";
import Footer from "./Footer";
export default function ShopShell({title,crumb,children}:{title:string;crumb:string;children:ReactNode}){
 return(<main className="bg-white"><Header solid/>
  <section className="relative overflow-hidden bg-[#1a120b] py-14 text-center">
   <img src="/images/spices-hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-40"/>
   <div className="relative">
    <h1 className="font-display text-5xl text-white">{title}</h1>
    <p className="mt-3 text-sm tracking-wide text-stone-200"><Link href="/" className="text-brand hover:underline">Home</Link> <span className="mx-1">›</span> {crumb}</p>
   </div>
  </section>
  {children}
  <Footer/></main>);
}
