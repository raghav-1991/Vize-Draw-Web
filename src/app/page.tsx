import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import ProblemsSection from "@/components/home/ProblemsSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import UseCasesSection from "@/components/home/UseCasesSection";
import WorkflowSection from "@/components/home/WorkflowSection";
import BeforeAfterSection from "@/components/home/BeforeAfterSection";
import EnterpriseSection from "@/components/home/EnterpriseSection";
import FAQSection from "@/components/home/FAQSection";
import CTASection from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <ProblemsSection />
      <FeaturesSection />
      <UseCasesSection />
      <WorkflowSection />
      <BeforeAfterSection />
      <EnterpriseSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
