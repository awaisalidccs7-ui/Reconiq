import { motion } from "motion/react";
import { Shield, Cloud, ArrowRight } from "lucide-react";

interface ArchitectureDiagramProps {
  darkMode: boolean;
}

const browserComponents = [
  { name: "DuckDB-WASM", sub: "OLAP Engine", color: "#06b6d4" },
  { name: "Apache Arrow", sub: "Zero-copy pipeline", color: "#818cf8" },
  { name: "Anofox WASM", sub: "ML / Statistics", color: "#a855f7" },
  { name: "Graphology", sub: "Fraud detection", color: "#f43f5e" },
  { name: "Orama Search", sub: "Full-text search", color: "#10b981" },
  { name: "9 Web Workers", sub: "Comlink bridge", color: "#f59e0b" },
  { name: "Vercel AI SDK", sub: "AI orchestration", color: "#fb923c" },
  { name: "HODS Agents", sub: "9 specialists", color: "#34d399" },
  { name: "OPFS Storage", sub: "Persistent local", color: "#38bdf8" },
];

export function ArchitectureDiagram({ darkMode }: ArchitectureDiagramProps) {
  return (
    <section
      id="architecture"
      className="py-24"
      style={{
        background: darkMode
          ? "linear-gradient(180deg, #080f1e, #0f172a)"
          : "linear-gradient(180deg, #f8fafc, #ffffff)",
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
            style={{ background: "rgba(129,140,248,0.1)", color: "#818cf8", border: "1px solid rgba(129,140,248,0.2)" }}
          >
            Architecture
          </span>
          <h2
            className={darkMode ? "text-white" : "text-slate-900"}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.03em" }}
          >
            Built different, by design
          </h2>
          <p className={`text-lg mt-4 max-w-2xl mx-auto ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
            The entire compute stack runs inside your browser tab. The cloud is optional.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row items-stretch gap-6 justify-center">
          {/* Browser box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 max-w-xl rounded-2xl overflow-hidden"
            style={{
              border: "2px solid rgba(6,182,212,0.4)",
              background: darkMode ? "rgba(6,182,212,0.04)" : "rgba(6,182,212,0.03)",
            }}
          >
            {/* Browser chrome */}
            <div
              className="flex items-center gap-2 px-4 py-3 border-b"
              style={{ borderColor: "rgba(6,182,212,0.2)", background: "rgba(6,182,212,0.08)" }}
            >
              <div className="w-3 h-3 rounded-full bg-red-400/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
              <div className="w-3 h-3 rounded-full bg-green-400/60" />
              <span className="ml-2 text-xs font-semibold" style={{ color: "#06b6d4" }}>
                Your Browser — Chrome / Firefox / Safari
              </span>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-3 gap-3">
                {browserComponents.map((c, i) => (
                  <motion.div
                    key={c.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="rounded-xl p-3 text-center"
                    style={{
                      background: darkMode ? `${c.color}15` : `${c.color}10`,
                      border: `1px solid ${c.color}30`,
                    }}
                  >
                    <div className="text-xs font-bold mb-0.5" style={{ color: c.color }}>
                      {c.name}
                    </div>
                    <div className={`text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>{c.sub}</div>
                  </motion.div>
                ))}
              </div>

              {/* Privacy callout */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="mt-4 p-3 rounded-xl flex items-center gap-3"
                style={{
                  background: "rgba(16,185,129,0.1)",
                  border: "1px solid rgba(16,185,129,0.3)",
                }}
              >
                <Shield size={18} color="#10b981" />
                <div>
                  <p className="text-xs font-bold text-emerald-500">Your data never touches our servers.</p>
                  <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                    All processing happens locally. OPFS + IndexedDB for persistence.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Arrow + optional label */}
          <div className="flex lg:flex-col items-center justify-center gap-2 py-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col items-center gap-1 text-center"
            >
              <div
                className="px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.3)" }}
              >
                Optional
              </div>
              <ArrowRight
                size={20}
                className="lg:rotate-0 rotate-90"
                style={{ color: darkMode ? "#475569" : "#94a3b8" }}
              />
            </motion.div>
          </div>

          {/* Supabase optional */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-64 rounded-2xl p-6 flex flex-col items-center justify-center text-center"
            style={{
              border: "1px dashed rgba(245,158,11,0.4)",
              background: darkMode ? "rgba(245,158,11,0.04)" : "rgba(245,158,11,0.03)",
            }}
          >
            <Cloud size={32} style={{ color: "#f59e0b" }} className="mb-3" />
            <h3
              className="mb-1"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, color: "#f59e0b", fontSize: "1rem" }}
            >
              Supabase Cloud Sync
            </h3>
            <p className={`text-xs leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
              Opt-in only. Team collaboration, audit trails, and cross-device sync. Your choice to enable.
            </p>
            <ul className="mt-4 text-left space-y-2 w-full">
              {["Team reconciliation", "Audit log retention", "Multi-device sync", "SOC 2 compliant"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs" style={{ color: darkMode ? "#64748b" : "#94a3b8" }}>
                  <span style={{ color: "#f59e0b" }}>•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Worker details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-8 p-6 rounded-2xl"
          style={{
            background: darkMode ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
            border: darkMode ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <p className={`text-xs uppercase tracking-widest font-semibold mb-3 ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
            Worker architecture
          </p>
          <div className="flex flex-wrap gap-2">
            {["DuckDB Worker", "Arrow Serializer", "AI Orchestrator", "Fraud Graph", "ML Engine", "Search Index", "Storage Manager", "Sync Worker", "Export Pipeline"].map((w) => (
              <span
                key={w}
                className="px-3 py-1 rounded-full text-xs font-mono"
                style={{
                  background: darkMode ? "rgba(129,140,248,0.1)" : "rgba(129,140,248,0.08)",
                  color: "#818cf8",
                  border: "1px solid rgba(129,140,248,0.2)",
                }}
              >
                {w}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
