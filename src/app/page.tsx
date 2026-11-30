import { EquipmentSection } from "@/components/home/equipment-section";
import { Hero } from "@/components/home/hero";
import { ServicesOverview } from "@/components/home/services-overview";
import { AiAdvantage } from "@/components/home/ai-advantage";
import { WhyUs } from "@/components/home/why-us";

export default function Home() {
  return (
    <main>
      <Hero />
      <ServicesOverview />
      <EquipmentSection />
      <AiAdvantage />
      <WhyUs />
    </main>
  );
}
