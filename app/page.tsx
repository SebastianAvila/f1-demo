import Hero from "@/components/Hero";
import Timeline from "@/components/Timeline";
import Galeria from "@/components/Galeria";
import Victorias from "@/components/Victorias";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <main className="bg-[#0a0a0a]">
      <Hero />
      <Timeline />
      <Galeria />
      <Victorias />
      <Stats />
    </main>
  );
}
