"use client";
import Link from "next/link";
import ShopShell from "@/components/ShopShell";
import {useCart} from "@/components/CartContext";
import {money} from "@/components/data";
export default function CartPage(){
 const{items,setQty,remove,subtotal}=useCart();
 return(<ShopShell title="Shopping Cart" crumb="Cart">
  <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-10">
   {items.length===0?<div className="py-16 text-center"><p className="font-display text-4xl text-brown">Your cart is empty</p><Link href="/collections/all" className="mt-6 inline-block rounded-full bg-brown px-10 py-3.5 font-semibold text-white hover:bg-brand hover:text-black">Continue Shopping</Link></div>
   :<div className="grid gap-10 lg:grid-cols-[1fr_360px]">
    <div className="overflow-x-auto">
     <table className="w-full min-w-[640px] text-left">
      <thead><tr className="border-b-2 border-stone-200 font-display text-xl text-brown"><th className="py-3">Product</th><th>Price</th><th>Quantity</th><th>Total</th><th/></tr></thead>
      <tbody>{items.map(({product:p,qty})=>(<tr key={p.slug} className="border-b border-stone-100">
       <td className="py-4"><Link href={`/products/${p.slug}`} className="flex items-center gap-4"><img src={p.img} alt={p.name} style={{filter:p.hue,objectPosition:p.pos}} className="h-16 w-16 rounded-full object-cover"/><span className="font-display text-xl text-brown hover:text-brand">{p.name}</span></Link></td>
       <td>{money(p.price)}</td>
       <td><div className="flex w-fit items-center rounded-full border border-stone-300"><button aria-label="Decrease" onClick={()=>setQty(p.slug,qty-1)} className="px-3 py-1.5 text-lg">−</button><span className="w-7 text-center font-medium">{qty}</span><button aria-label="Increase" onClick={()=>setQty(p.slug,qty+1)} className="px-3 py-1.5 text-lg">+</button></div></td>
       <td className="font-semibold">{money(p.price*qty)}</td>
       <td><button onClick={()=>remove(p.slug)} aria-label={`Remove ${p.name}`} className="text-xl text-red-600 hover:scale-110">×</button></td>
      </tr>))}</tbody>
     </table>
     <Link href="/collections/all" className="mt-6 inline-block font-medium text-brown hover:text-brand">← Continue shopping</Link>
    </div>
    <aside className="h-fit bg-cream p-7">
     <h3 className="font-display text-3xl text-brown">Cart Totals</h3>
     <div className="mt-5 flex justify-between border-b border-stone-200 pb-3"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
     <div className="mt-3 flex justify-between"><span>Shipping</span><span className="text-stone-500">Calculated at checkout</span></div>
     <Link href="/checkout" className="mt-7 block rounded-full bg-brand py-3.5 text-center font-semibold text-black transition hover:bg-brown hover:text-white">Proceed to Checkout</Link>
    </aside>
   </div>}
  </section>
 </ShopShell>);
}
