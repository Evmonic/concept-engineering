import { EquipmentSection } from "@/components/home/equipment-section";
import { Hero } from "@/components/home/hero";
import { ServicesOverview } from "@/components/home/services-overview";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesOverview />
      <EquipmentSection />
    </main>
  );
}
