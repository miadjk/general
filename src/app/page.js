import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import VisitUsSection from "@/components/VisitUsSection";
import Footer from "@/components/Footer";
import DemoBadge from "@/components/DemoBadge";

export default function Home() {
  return (
    <>
      <Preloader />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brown focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <MenuSection />
        <FeaturedProducts />
        <GallerySection />
        <VisitUsSection />
      </main>
      <Footer />
      <DemoBadge />
    </>
  );
}
