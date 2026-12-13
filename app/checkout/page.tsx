"use client";
import {useState,type FormEvent} from "react";
import Link from "next/link";
import ShopShell from "@/components/ShopShell";
import {useCart} from "@/components/CartContext";
import {money} from "@/components/data";
const input="w-full rounded-lg border border-stone-300 px-4 py-3 outline-none transition focus:border-brand";
export default function CheckoutPage(){
 const{items,subtotal,clear}=useCart();const[pay,setPay]=useState("cod");const[done,setDone]=useState(false);
 const shipping=items.length?120:0;const total=subtotal+shipping;
 const submit=(e:FormEvent)=>{e.preventDefault();setDone(true);clear();};
 return(<ShopShell title="Checkout" crumb="Checkout">
  <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-10">
   {done?<div className="mx-auto max-w-xl py-16 text-center">
     <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand text-4xl text-white">✓</div>
     <h2 className="mt-6 font-display text-5xl text-brown">Order Placed!</h2>
     <p className="mt-3 text-stone-600">Thank you for your order. We will contact you shortly to confirm delivery.</p>
     <Link href="/collections/all" className="mt-7 inline-block rounded-full bg-brown px-10 py-3.5 font-semibold text-white hover:bg-brand hover:text-black">Continue Shopping</Link>
    </div>
   :items.length===0?<div className="py-16 text-center"><p className="font-display text-4xl text-brown">Your cart is empty</p><Link href="/collections/all" className="mt-6 inline-block rounded-full bg-brown px-10 py-3.5 font-semibold text-white hover:bg-brand hover:text-black">Shop Now</Link></div>
   :<form onSubmit={submit} className="grid gap-10 lg:grid-cols-[1fr_400px]">
    <div>
     <h3 className="font-display text-3xl text-brown">Contact Information</h3>
     <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <input required placeholder="Full name" className={input}/><input required type="tel" placeholder="Phone number" className={input}/>
      <input required type="email" placeholder="Email address" className={`${input} sm:col-span-2`}/>
     </div>
     <h3 className="mt-10 font-display text-3xl text-brown">Shipping Address</h3>
     <div className="mt-5 grid gap-4 sm:grid-cols-2">
      <input required placeholder="Address" className={`${input} sm:col-span-2`}/>
      <input required placeholder="City" className={input}/><input placeholder="Postal code" className={input}/>
      <input required placeholder="Country" defaultValue="Bangladesh" className={`${input} sm:col-span-2`}/>
      <textarea placeholder="Order notes (optional)" rows={3} className={`${input} sm:col-span-2`}/>
     </div>
     <h3 className="mt-10 font-display text-3xl text-brown">Payment</h3>
     <div className="mt-5 space-y-3">
      <label className={`flex cursor-pointer items-center gap-3 rounded-lg border-2 p-4 ${pay==="cod"?"border-brand bg-cream":"border-stone-200"}`}>
       <input type="radio" name="pay" checked={pay==="cod"} onChange={()=>setPay("cod")} className="accent-[#a64b00]"/>
       <span><strong>Cash on Delivery</strong><span className="block text-sm text-stone-500">Pay when your order arrives.</span></span></label>
      <label className={`flex cursor-pointer items-center gap-3 rounded-lg border-2 p-4 ${pay==="card"?"border-brand bg-cream":"border-stone-200"}`}>
       <input type="radio" name="pay" checked={pay==="card"} onChange={()=>setPay("card")} className="accent-[#a64b00]"/>
       <span><strong>Card Payment</strong><span className="block text-sm text-stone-500">Demo checkout — card fields are disabled, no real payment is taken.</span></span></label>
      {pay==="card"&&<div className="grid gap-4 rounded-lg bg-stone-50 p-4 sm:grid-cols-2">
       <input disabled placeholder="Card number" className={`${input} bg-stone-100 sm:col-span-2`}/>
       <input disabled placeholder="MM / YY" className={`${input} bg-stone-100`}/><input disabled placeholder="CVC" className={`${input} bg-stone-100`}/></div>}
     </div>
    </div>
    <aside className="h-fit bg-cream p-7">
     <h3 className="font-display text-3xl text-brown">Order Summary</h3>
     <ul className="mt-5 space-y-4">{items.map(({product:p,qty})=>(<li key={p.slug} className="flex items-center gap-3">
      <span className="relative"><img src={p.img} alt={p.name} style={{filter:p.hue,objectPosition:p.pos}} className="h-14 w-14 rounded-full object-cover"/><span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-brown text-[11px] text-white">{qty}</span></span>
      <span className="flex-1 font-medium">{p.name}</span><strong>{money(p.price*qty)}</strong></li>))}</ul>
     <div className="mt-6 space-y-2 border-t border-stone-200 pt-4">
      <div className="flex justify-between"><span>Subtotal</span><span>{money(subtotal)}</span></div>
      <div className="flex justify-between"><span>Shipping</span><span>{money(shipping)}</span></div>
      <div className="flex justify-between border-t border-stone-200 pt-3 text-lg font-bold"><span>Total</span><span>{money(total)}</span></div>
     </div>
     <button type="submit" className="mt-7 w-full rounded-full bg-brand py-4 font-semibold text-black transition hover:bg-brown hover:text-white">Place Order</button>
     <Link href="/cart" className="mt-4 block text-center font-medium text-brown hover:text-brand">← Return to cart</Link>
    </aside>
   </form>}
  </section>
 </ShopShell>);
}
