import { useOutletContext } from "react-router";
import { FAQSection } from "../components/FAQSection";
import { CTAFooter } from "../components/CTAFooter";

type OutletContext = { darkMode: boolean };

export function FAQ() {
  const { darkMode } = useOutletContext<OutletContext>();
  return (
    <>
      <div className="pt-16">
        <FAQSection darkMode={darkMode} />
      </div>
      <CTAFooter darkMode={darkMode} />
    </>
  );
}
