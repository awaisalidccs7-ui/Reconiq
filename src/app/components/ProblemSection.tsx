import { motion } from "motion/react";
import { X, Check, Clock, DollarSign, Server, WifiOff, Zap } from "lucide-react";

interface ProblemSectionProps {
  darkMode: boolean;
}

const oldWay = [
  { icon: Clock, text: "3–12 months to implement BlackLine or Trintech" },
  { icon: DollarSign, text: "$77K–$340K per year for BlackLine licensing" },
  { icon: Server, text: "Your financial data uploaded to their servers" },
  { icon: WifiOff, text: "Useless offline — internet required for every query" },
  { icon: Clock, text: "100–500ms query latency on cloud infrastructure" },
  { icon: X, text: "Months of IT involvement, change management, training" },
];

const newWay = [
  { icon: Zap, text: "Same-day setup — works instantly in your browser" },
  { icon: DollarSign, text: "Free tier available. Pro from $29/mo. No surprise bills." },
  { icon: Check, text: "Data never leaves your device. Zero upload required." },
  { icon: Check, text: "Full offline capability — reconcile on a plane" },
  { icon: Zap, text: "5–20ms query latency via DuckDB-WASM (10–50× faster)" },
  { icon: Check, text: "No IT department. Open browser, import CSV, start reconciling." },
];

export function ProblemSection({ darkMode }: ProblemSectionProps) {
  return (
    <section
      id="problem"
      className="py-24"
      style={{
        background: darkMode ? "#0f172a" : "#ffffff",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ background: "rgba(239,68,68,0.1)", color: "#ef4444", border: "1px solid rgba(239,68,68,0.2)" }}
          >
            The Problem
          </span>
          <h2
            className={`mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.03em" }}
          >
            Legacy tools were built for{" "}
            <span style={{ color: "#ef4444" }}>a different era</span>
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
            BlackLine and Trintech were founded in 2001 and 1998. Their cloud monolith architecture
            made sense then. It's now a liability. You shouldn't need a 6-month implementation to reconcile accounts.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Old way */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-8"
            style={{
              background: darkMode ? "rgba(239,68,68,0.05)" : "#fff5f5",
              border: "1px solid rgba(239,68,68,0.2)",
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-red-500/20 flex items-center justify-center">
                <X size={16} color="#ef4444" />
              </div>
              <div>
                <h3
                  className="text-red-500"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.1rem" }}
                >
                  BlackLine / Trintech
                </h3>
                <span className="text-xs text-red-400/70">Legacy cloud monolith</span>
              </div>
            </div>
            <ul className="space-y-4">
              {oldWay.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <X size={10} color="#ef4444" />
                  </div>
                  <span className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* New way */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl p-8 relative overflow-hidden"
            style={{
              background: darkMode ? "rgba(6,182,212,0.05)" : "rgba(6,182,212,0.04)",
              border: "1px solid rgba(6,182,212,0.3)",
            }}
          >
            <div
              className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 blur-3xl"
              style={{ background: "#06b6d4", transform: "translate(30%, -30%)" }}
            />
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(6,182,212,0.2)" }}>
                <Zap size={16} color="#06b6d4" />
              </div>
              <div>
                <h3
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.1rem", color: "#06b6d4" }}
                >
                  ReconciQ
                </h3>
                <span className="text-xs" style={{ color: "rgba(6,182,212,0.6)" }}>Browser-native OLAP</span>
              </div>
            </div>
            <ul className="space-y-4">
              {newWay.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(6,182,212,0.2)" }}
                  >
                    <Check size={10} color="#06b6d4" />
                  </div>
                  <span className={`text-sm ${darkMode ? "text-slate-300" : "text-slate-700"}`}>{item.text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Big stat callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 rounded-2xl p-8 text-center"
          style={{
            background: darkMode
              ? "linear-gradient(135deg, rgba(6,182,212,0.1), rgba(15,23,42,0.8))"
              : "linear-gradient(135deg, rgba(6,182,212,0.08), rgba(248,250,252,0.8))",
            border: "1px solid rgba(6,182,212,0.25)",
          }}
        >
          <p className={`text-base mb-2 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
            Average BlackLine implementation cost
          </p>
          <p
            className="mb-1"
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: "clamp(2rem, 6vw, 3.5rem)",
              fontWeight: 800,
              color: "#ef4444",
              lineHeight: 1,
            }}
          >
            $340,000+
          </p>
          <p className={`text-sm ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
            per year + 12 months of professional services
          </p>
          <p
            className="mt-4 text-lg font-semibold"
            style={{ color: "#06b6d4", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            ReconciQ starts at $0. Same day. Your laptop.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
