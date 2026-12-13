const cols:[string,string[]][]=[
["Help",["Search","Help","Information","Privacy Policy","Shipping Details"]],
["Support",["Contact us","About us","Careers","Refunds","Deliveries"]],
["Information",["Search Terms","Advanced Search","Help & Faq's","Store Location","Orders & Returns"]]];
export default function Footer(){
 return(<footer className="relative overflow-hidden bg-[#101410] text-stone-200">
  <img src="/images/morich-gura.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" style={{filter:"brightness(.5)"}}/>
  <div className="relative mx-auto grid max-w-[1500px] gap-12 px-6 py-20 sm:px-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr_1.4fr]">
   <div>
    <h4 className="font-display text-[28px] text-brand">About us</h4>
    <p className="mt-5 max-w-xs leading-relaxed text-stone-300">Fresh herbs and spices, sourced with care and packed for flavour. From our store to your kitchen.</p>
    <a href="#" className="mt-5 inline-block text-brand hover:text-white">Read More</a>
    <div className="mt-6 flex gap-4 text-white">{["f","◎","in"].map(s=>(<a key={s} href="#" className="grid h-9 w-9 place-items-center rounded-full border border-white/30 text-sm transition hover:bg-brand hover:text-black">{s}</a>))}</div>
   </div>
   {cols.map(([title,links])=>(<div key={title}>
    <h4 className="font-display text-[28px] text-brand">{title}</h4>
    <ul className="mt-5 space-y-3">{links.map(l=>(<li key={l}><a href="#" className="transition hover:text-brand"><span className="mr-2 text-brand">›</span>{l}</a></li>))}</ul>
   </div>))}
   <div>
    <h4 className="font-display text-[28px] text-brand">Contact us</h4>
    <ul className="mt-5 space-y-3.5">
     <li>⌂&nbsp; 11244 Spice Lane, Dhaka, Bangladesh</li>
     <li>☎&nbsp; 0000 - 123 - 456789</li>
     <li>◷&nbsp; 9.30AM - 7.30PM</li>
     <li>✉&nbsp; mail@example.com</li>
    </ul>
    <div className="mt-6 flex flex-wrap gap-2">{["VISA","Mastercard","AMEX","PayPal","Discover"].map(p=>(<span key={p} className="rounded bg-white px-2.5 py-1 text-[11px] font-bold text-ink">{p}</span>))}</div>
   </div>
  </div>
  <div className="relative border-t border-white/15">
   <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-6 py-6 text-[15px] sm:px-12">
    <p>© 2026 Waffy. All rights reserved.</p>
    <div className="flex gap-3"><a href="#" className="hover:text-brand">Home page</a><span>|</span><a href="#" className="hover:text-brand">Privacy Policy</a><span>|</span><a href="#" className="hover:text-brand">Search</a></div>
   </div>
  </div>
  <a href="#" aria-label="Back to top" className="absolute bottom-24 right-6 grid h-11 w-11 place-items-center rounded-full border border-brand bg-black/50 text-xl text-white transition hover:bg-brand hover:text-black">↑</a>
 </footer>);
}
