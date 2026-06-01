import { useOutletContext } from "react-router";
import { PricingSection } from "../components/PricingSection";
import { Testimonials } from "../components/Testimonials";
import { CTAFooter } from "../components/CTAFooter";

type OutletContext = { darkMode: boolean };

export function Pricing() {
  const { darkMode } = useOutletContext<OutletContext>();
  return (
    <>
      <div className="pt-16">
        <PricingSection darkMode={darkMode} />
        <Testimonials darkMode={darkMode} />
      </div>
      <CTAFooter darkMode={darkMode} />
    </>
  );
}
