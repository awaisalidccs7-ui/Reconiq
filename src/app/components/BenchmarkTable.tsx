import { motion } from "motion/react";
import { Check, X } from "lucide-react";

interface BenchmarkTableProps {
  darkMode: boolean;
}

const rows = [
  {
    metric: "Query Latency",
    blackline: "100–500ms",
    trintech: "100–500ms",
    reconciq: "5–20ms",
    highlight: true,
  },
  {
    metric: "Offline Capable",
    blackline: false,
    trintech: false,
    reconciq: true,
    highlight: true,
  },
  {
    metric: "Implementation Time",
    blackline: "3–12 months",
    trintech: "3–9 months",
    reconciq: "Same day",
    highlight: true,
  },
  {
    metric: "Annual Cost",
    blackline: "$77K–$340K",
    trintech: "$35K–$175K",
    reconciq: "Free → $29/mo",
    highlight: true,
  },
  {
    metric: "Data Leaves Your Control",
    blackline: true,
    trintech: true,
    reconciq: false,
    invert: true,
    highlight: true,
  },
  {
    metric: "Offline ML / AI",
    blackline: false,
    trintech: false,
    reconciq: true,
    highlight: false,
  },
  {
    metric: "Fraud Detection",
    blackline: "Add-on",
    trintech: "Add-on",
    reconciq: "Built-in",
    highlight: false,
  },
  {
    metric: "Max Rows Rendered",
    blackline: "~100K",
    trintech: "~50K",
    reconciq: "2M+",
    highlight: false,
  },
  {
    metric: "Setup Complexity",
    blackline: "Months of IT",
    trintech: "Months of IT",
    reconciq: "Open browser",
    highlight: false,
  },
];

function Cell({ value, isReconciq, invert }: { value: string | boolean; isReconciq?: boolean; invert?: boolean }) {
  if (typeof value === "boolean") {
    const positive = invert ? !value : value;
    return (
      <div className="flex justify-center">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center"
          style={{
            background: positive
              ? isReconciq
                ? "rgba(6,182,212,0.2)"
                : "rgba(16,185,129,0.15)"
              : "rgba(239,68,68,0.15)",
          }}
        >
          {positive ? (
            <Check size={12} color={isReconciq ? "#06b6d4" : "#10b981"} />
          ) : (
            <X size={12} color="#ef4444" />
          )}
        </div>
      </div>
    );
  }
  return (
    <span
      className="text-sm font-medium"
      style={{ color: isReconciq ? "#06b6d4" : undefined }}
    >
      {value}
    </span>
  );
}

export function BenchmarkTable({ darkMode }: BenchmarkTableProps) {
  return (
    <section
      id="benchmarks"
      className="py-24"
      style={{
        background: darkMode ? "#0f172a" : "#ffffff",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", border: "1px solid rgba(16,185,129,0.2)" }}
          >
            Competitive Analysis
          </span>
          <h2
            className={darkMode ? "text-white" : "text-slate-900"}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.03em" }}
          >
            The numbers don't lie
          </h2>
          <p className={`text-lg mt-4 max-w-2xl mx-auto ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
            Real benchmarks. Real cost comparisons. No marketing fluff.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden"
          style={{
            border: darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.08)",
            boxShadow: darkMode ? "none" : "0 4px 24px rgba(0,0,0,0.06)",
          }}
        >
          {/* Table header */}
          <div
            className="grid grid-cols-4 gap-0"
            style={{ background: darkMode ? "#1e293b" : "#f1f5f9" }}
          >
            <div className="p-4 text-xs font-semibold uppercase tracking-wider" style={{ color: darkMode ? "#64748b" : "#94a3b8" }}>
              Metric
            </div>
            {["BlackLine", "Trintech", "ReconciQ"].map((name, i) => (
              <div
                key={name}
                className="p-4 text-center"
                style={{
                  background: i === 2
                    ? darkMode
                      ? "rgba(6,182,212,0.1)"
                      : "rgba(6,182,212,0.08)"
                    : undefined,
                  borderLeft: darkMode ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.05)",
                }}
              >
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: i === 2 ? "#06b6d4" : darkMode ? "#64748b" : "#94a3b8" }}
                >
                  {name}
                </span>
                {i === 2 && (
                  <div
                    className="mt-1 inline-block px-2 py-0.5 rounded-full text-xs"
                    style={{ background: "rgba(6,182,212,0.2)", color: "#06b6d4", fontSize: "10px" }}
                  >
                    ★ Best
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <motion.div
              key={row.metric}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="grid grid-cols-4 gap-0"
              style={{
                background: i % 2 === 0
                  ? darkMode ? "rgba(255,255,255,0.015)" : "rgba(0,0,0,0.01)"
                  : "transparent",
                borderTop: darkMode ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.04)",
              }}
            >
              <div className={`p-4 text-sm font-medium ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                {row.metric}
              </div>
              <div
                className="p-4 text-center"
                style={{ borderLeft: darkMode ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.04)" }}
              >
                <Cell value={row.blackline} invert={row.invert} />
              </div>
              <div
                className="p-4 text-center"
                style={{ borderLeft: darkMode ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.04)" }}
              >
                <Cell value={row.trintech} invert={row.invert} />
              </div>
              <div
                className="p-4 text-center"
                style={{
                  borderLeft: darkMode ? "1px solid rgba(255,255,255,0.05)" : "1px solid rgba(0,0,0,0.04)",
                  background: "rgba(6,182,212,0.05)",
                }}
              >
                <Cell value={row.reconciq} isReconciq invert={row.invert} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <p className={`text-xs mt-4 text-center ${darkMode ? "text-slate-600" : "text-slate-400"}`}>
          BlackLine and Trintech pricing sourced from public filings and industry reports. ReconciQ benchmarks measured on M2 MacBook Pro, Chrome 120, 500K transaction dataset.
        </p>
      </div>
    </section>
  );
}
