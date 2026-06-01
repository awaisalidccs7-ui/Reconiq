import { useOutletContext } from "react-router";
import { ArchitectureDiagram } from "../components/ArchitectureDiagram";
import { CTAFooter } from "../components/CTAFooter";

type OutletContext = { darkMode: boolean };

export function Architecture() {
  const { darkMode } = useOutletContext<OutletContext>();
  return (
    <>
      <div className="pt-16">
        <ArchitectureDiagram darkMode={darkMode} />
      </div>
      <CTAFooter darkMode={darkMode} />
    </>
  );
}
