import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Products from "@/components/sections/Products";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import Newsletter from "@/components/sections/Newsletter";
import FAQ from "@/components/sections/FAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Products />
      <Features />
      <Testimonials />
      <Newsletter />
      <FAQ />
    </>
  );
}
