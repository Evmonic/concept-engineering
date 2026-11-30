import { EquipmentSection } from "@/components/home/equipment-section";
import { Hero } from "@/components/home/hero";
import { ServicesOverview } from "@/components/home/services-overview";
import { AiAdvantage } from "@/components/home/ai-advantage";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesOverview />
      <EquipmentSection />
      <AiAdvantage />
    </main>
  );
}
