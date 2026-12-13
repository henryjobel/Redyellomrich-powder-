import ShopShell from "@/components/ShopShell";
import {VisionMission} from "@/components/Sections";
export default function About(){
 return(<ShopShell title="About Us" crumb="About">
  <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
   <img src="/images/spices-hero.jpg" alt="Our spices" className="aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl"/>
   <div>
    <p className="text-sm font-bold uppercase tracking-[0.3em] text-brand">Our Story</p>
    <h2 className="mt-3 font-display text-5xl text-brown">Pure Holud, Morich &amp; Masala</h2>
    <p className="mt-6 leading-relaxed text-stone-600">We started with a simple frustration: the spices in the market looked bright but tasted dull. So we began sourcing raw turmeric, chilli and everyday masala ourselves, grinding them in small batches and packing them fresh — the way spices should be.</p>
    <p className="mt-4 leading-relaxed text-stone-600">Today we deliver to families across Bangladesh, with honest weights, fair prices in taka, and no added colour or mixing. What you see in the jar is exactly what goes into your cooking.</p>
    <div className="mt-8 grid grid-cols-3 gap-4 text-center">
     {[["100%","Pure & Natural"],["Small","Batch Grinding"],["64","Districts Delivered"]].map(([n,l])=>(
      <div key={l} className="rounded-2xl bg-cream p-5"><p className="font-display text-3xl text-brown">{n}</p><p className="mt-1 text-xs font-semibold uppercase tracking-wide text-stone-500">{l}</p></div>))}
    </div>
   </div>
  </section>
  <VisionMission/>
 </ShopShell>);
}
