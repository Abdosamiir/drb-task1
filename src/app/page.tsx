import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import Services from "@/components/Services";
import LatestCars from "@/components/LatestCars";
import Features from "@/components/Features";
import Perspective from "@/components/Perspective";
import ImageGallery from "@/components/ImageGallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Hero />
        <AboutUs />
        <Services />
        <LatestCars />
        <Features />
        <Perspective />
        <ImageGallery />
      </main>

      <Footer />
    </div>
  );
}
