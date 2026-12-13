import {notFound} from "next/navigation";
import ShopShell from "@/components/ShopShell";
import ProductDetail from "@/components/ProductDetail";
import {bySlug,products} from "@/components/data";
export function generateStaticParams(){return products.map(p=>({slug:p.slug}));}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
 const{slug}=await params;const p=bySlug(slug);if(!p)notFound();
 return(<ShopShell title={p.name} crumb={p.name}><ProductDetail p={p}/></ShopShell>);
}
