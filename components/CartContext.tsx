"use client";
import {createContext,useContext,useMemo,useState,type ReactNode} from "react";
import Link from "next/link";
import {money,type Product} from "./data";
export type CartItem={product:Product;qty:number};
type Ctx={items:CartItem[];count:number;subtotal:number;open:boolean;setOpen:(v:boolean)=>void;add:(p:Product,qty?:number)=>void;remove:(slug:string)=>void;setQty:(slug:string,qty:number)=>void;clear:()=>void};
const CartCtx=createContext<Ctx|null>(null);
export function useCart(){const c=useContext(CartCtx);if(!c)throw new Error("useCart outside provider");return c;}
export function CartProvider({children}:{children:ReactNode}){
 const[items,setItems]=useState<CartItem[]>([]);const[open,setOpen]=useState(false);
 const add=(p:Product,qty=1)=>{setItems(prev=>{const f=prev.find(i=>i.product.slug===p.slug);return f?prev.map(i=>i.product.slug===p.slug?{...i,qty:i.qty+qty}:i):[...prev,{product:p,qty}]});setOpen(true);};
 const remove=(slug:string)=>setItems(prev=>prev.filter(i=>i.product.slug!==slug));
 const setQty=(slug:string,qty:number)=>setItems(prev=>qty<1?prev.filter(i=>i.product.slug!==slug):prev.map(i=>i.product.slug===slug?{...i,qty}:i));
 const clear=()=>setItems([]);
 const count=items.reduce((a,i)=>a+i.qty,0);const subtotal=items.reduce((a,i)=>a+i.qty*i.product.price,0);
 const value=useMemo(()=>({items,count,subtotal,open,setOpen,add,remove,setQty,clear}),[items,count,subtotal,open]);
 return(<CartCtx.Provider value={value}>{children}<CartDrawer/></CartCtx.Provider>);
}
function CartDrawer(){
 const{items,open,setOpen,setQty,remove,subtotal,count}=useCart();
 return(<>
  <div onClick={()=>setOpen(false)} className={`fixed inset-0 z-[70] bg-black/60 transition-opacity ${open?"opacity-100":"pointer-events-none opacity-0"}`}/>
  <aside className={`fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ${open?"translate-x-0":"translate-x-full"}`} aria-label="Shopping cart">
   <div className="flex items-center justify-between bg-black px-6 py-5 text-white">
    <h3 className="font-display text-2xl text-brand">Your Cart ({count})</h3>
    <button onClick={()=>setOpen(false)} aria-label="Close cart" className="grid h-9 w-9 place-items-center rounded-full border border-white/40 text-xl hover:bg-brand hover:text-black">×</button>
   </div>
   <div className="flex-1 overflow-y-auto px-6 py-5">
    {items.length===0?<div className="pt-16 text-center"><p className="font-display text-3xl text-brown">Your cart is empty</p><p className="mt-2 text-stone-500">Add some fresh spices to get started.</p><Link href="/collections/all" onClick={()=>setOpen(false)} className="mt-6 inline-block rounded-full bg-brown px-8 py-3 font-medium text-white hover:bg-brand hover:text-black">Shop Now</Link></div>
    :items.map(({product:p,qty})=>(<div key={p.slug} className="flex gap-4 border-b border-stone-100 py-4">
      <Link href={`/products/${p.slug}`} onClick={()=>setOpen(false)}><img src={p.img} alt={p.name} style={{filter:p.hue,objectPosition:p.pos}} className="h-20 w-20 rounded-full object-cover"/></Link>
      <div className="flex-1">
       <Link href={`/products/${p.slug}`} onClick={()=>setOpen(false)} className="font-display text-xl text-brown hover:text-brand">{p.name}</Link>
       <p className="text-sm text-stone-500">{money(p.price)} each</p>
       <div className="mt-2 flex items-center gap-3">
        <div className="flex items-center rounded-full border border-stone-300"><button aria-label="Decrease" onClick={()=>setQty(p.slug,qty-1)} className="px-3 py-1 text-lg">−</button><span className="w-6 text-center font-medium">{qty}</span><button aria-label="Increase" onClick={()=>setQty(p.slug,qty+1)} className="px-3 py-1 text-lg">+</button></div>
        <button onClick={()=>remove(p.slug)} className="text-sm text-red-600 hover:underline">Remove</button>
       </div>
      </div>
      <p className="font-semibold">{money(p.price*qty)}</p>
     </div>))}
   </div>
   {items.length>0&&<div className="border-t px-6 py-5">
    <div className="flex justify-between text-lg"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
    <p className="mt-1 text-sm text-stone-500">Shipping & taxes calculated at checkout.</p>
    <Link href="/checkout" onClick={()=>setOpen(false)} className="mt-4 block rounded-full bg-brand py-3.5 text-center font-semibold text-black transition hover:bg-brown hover:text-white">Checkout</Link>
    <Link href="/cart" onClick={()=>setOpen(false)} className="mt-3 block rounded-full border-2 border-brown py-3 text-center font-medium text-brown transition hover:bg-brown hover:text-white">View Cart</Link>
   </div>}
  </aside>
 </>);
}
