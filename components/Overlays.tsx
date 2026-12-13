"use client";
import {useEffect,useState} from "react";
export default function Overlays(){
 const[popup,setPopup]=useState(false);const[cookie,setCookie]=useState(true);const[done,setDone]=useState(false);
 useEffect(()=>{const t=setTimeout(()=>setPopup(true),900);return()=>clearTimeout(t)},[]);
 return(<>
  {popup&&<div className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-4" onClick={()=>setPopup(false)}>
   <div className="animate-pop relative w-full max-w-[680px] overflow-hidden shadow-2xl" onClick={e=>e.stopPropagation()}>
    <img src="/images/spice-bowls-top.jpg" alt="" className="absolute inset-0 h-full w-full object-cover"/>
    <button aria-label="Close" onClick={()=>setPopup(false)} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border-2 border-brown bg-white/80 text-lg text-brown">✕</button>
    <div className="relative mx-6 my-10 bg-[#c75b00]/90 px-6 py-12 text-center text-white sm:mx-12 sm:px-14">
     <h2 className="font-display text-4xl sm:text-[42px]">Get to know the latest offers</h2>
     <p className="mx-auto mt-4 max-w-md font-medium">Subscribe and get notified at first on the latest update and offers!</p>
     {done?<p className="mt-8 rounded-full bg-white px-6 py-3.5 font-semibold text-brown">Subscribed ✓ Thank you!</p>:
     <form onSubmit={e=>{e.preventDefault();setDone(true)}} className="mx-auto mt-8 flex max-w-[520px] overflow-hidden rounded-full border-2 border-white bg-white p-1">
      <input required type="email" placeholder="Enter your email id" className="w-full px-5 text-ink outline-none"/>
      <button className="shrink-0 rounded-full bg-[#a64b00] px-7 py-3 font-medium text-white transition hover:bg-brand">Submit ✉</button>
     </form>}
     <p className="mt-6 font-medium">We do not spam</p>
    </div>
   </div>
  </div>}
  {cookie&&<div className="fixed inset-x-0 bottom-0 z-50 bg-[#1d1308]/95 text-stone-300">
   <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-4 text-sm">
    <p>The cookie settings on this website are set to &apos;allow all cookies&apos; to give you the very best experience. Please click Accept Cookies to continue to use the site.</p>
    <div className="flex gap-3">
     <button onClick={()=>setCookie(false)} className="rounded-full bg-brand px-7 py-2.5 font-semibold text-black transition hover:bg-white">Accept</button>
     <button onClick={()=>setCookie(false)} className="rounded-full bg-brand px-7 py-2.5 font-semibold text-black transition hover:bg-white">Decline</button>
    </div>
   </div>
  </div>}
 </>);
}
