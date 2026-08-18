import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Location } from "@/components/Location";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Trusted } from "@/components/Trusted";
import { Footer } from "@/components/Footer";


export default function Home() {
  return (
    <div className="bg-[#0B1326]">
   <Navbar/>
   <main>
    <Hero/>
    <Trusted/>
    <About/>
    <Services/>
    <Location/>
    <Contact/>
    <Footer/>


   </main>
    </div>
  

  );
}
