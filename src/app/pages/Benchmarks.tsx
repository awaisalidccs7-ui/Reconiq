import { useOutletContext } from "react-router";
import { BenchmarkTable } from "../components/BenchmarkTable";
import { CTAFooter } from "../components/CTAFooter";

type OutletContext = { darkMode: boolean };

export function Benchmarks() {
  const { darkMode } = useOutletContext<OutletContext>();
  return (
    <>
      <div className="pt-16">
        <BenchmarkTable darkMode={darkMode} />
      </div>
      <CTAFooter darkMode={darkMode} />
    </>
  );
}
