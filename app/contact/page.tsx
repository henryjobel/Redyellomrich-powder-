"use client";
import {useState} from "react";
import ShopShell from "@/components/ShopShell";
const input="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30";
export default function Contact(){
 const[sent,setSent]=useState(false);
 return(<ShopShell title="Contact Us" crumb="Contact">
  <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-5">
   <div className="lg:col-span-2">
    <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand">Get In Touch</p>
    <h2 className="mt-3 font-display text-5xl text-brown">We&apos;d Love To Hear From You</h2>
    <p className="mt-5 leading-relaxed text-stone-600">Questions about an order, bulk or wholesale pricing? Call, WhatsApp or send us a message.</p>
    <div className="mt-8 space-y-4">
     {[["📞 Phone","01XXX-XXXXXX"],["💬 WhatsApp","01XXX-XXXXXX"],["✉️ Email","hello@example.com"],["📍 Address","Dhaka, Bangladesh"]].map(([l,v])=>(
      <div key={l} className="rounded-2xl bg-cream p-5"><p className="text-xs font-bold uppercase tracking-widest text-brown">{l}</p><p className="mt-1 font-medium">{v}</p></div>))}
    </div>
   </div>
   <div className="rounded-3xl border-2 border-brand/40 bg-white p-8 shadow-xl lg:col-span-3">
    {sent?(
     <div className="grid h-full place-items-center text-center">
      <div><p className="text-6xl">✅</p><h3 className="mt-4 font-display text-4xl text-brown">Message Received!</h3>
      <p className="mt-3 text-stone-600">Thank you. We will get back to you shortly.</p></div>
     </div>
    ):(
     <form onSubmit={e=>{e.preventDefault();setSent(true);}} className="grid gap-4 sm:grid-cols-2">
      <input required placeholder="Your name" className={input}/>
      <input required placeholder="Phone number" className={input}/>
      <input type="email" placeholder="Email (optional)" className={`${input} sm:col-span-2`}/>
      <textarea required rows={6} placeholder="Your message" className={`${input} sm:col-span-2`}/>
      <button className="rounded-full bg-brand px-10 py-4 font-bold uppercase tracking-wide text-black shadow-lg transition hover:bg-brown hover:text-white sm:col-span-2">Send Message</button>
     </form>
    )}
   </div>
  </section>
 </ShopShell>);
}
