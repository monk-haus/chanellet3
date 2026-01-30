import Hero from "@/components/Hero";
import GalleryStream from "@/components/GalleryStream";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="w-full flex flex-col items-center bg-gallery">

      <Hero />

      <GalleryStream />

      <Footer />

    </main>
  );
}