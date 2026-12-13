import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Overlays from "@/components/Overlays";
import {Blog,Features,Flavors,Gallery,HealthyHerbs,Offer50,Selected,Team,VisionMission} from "@/components/Sections";
import Footer from "@/components/Footer";
export default function Home(){
 return(<main className="relative"><Header/><Hero/><Products/><VisionMission/><HealthyHerbs/><Flavors/><Selected/><Offer50/><Team/><Gallery/><Blog/><Features/><Footer/><Overlays/></main>);
}
