import { useOutletContext } from "react-router";
import { FeatureGrid } from "../components/FeatureGrid";
import { ProductDemo } from "../components/ProductDemo";
import { CTAFooter } from "../components/CTAFooter";

type OutletContext = { darkMode: boolean };

export function Features() {
  const { darkMode } = useOutletContext<OutletContext>();
  return (
    <>
      <div className="pt-16">
        <FeatureGrid darkMode={darkMode} />
        <ProductDemo darkMode={darkMode} />
      </div>
      <CTAFooter darkMode={darkMode} />
    </>
  );
}
