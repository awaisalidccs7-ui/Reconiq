import { motion } from "motion/react";
import {
  Brain, Database, Shield, FlaskConical, MessageSquare, Grid3x3,
  Lock, Link2, GitBranch,
} from "lucide-react";

interface FeatureGridProps {
  darkMode: boolean;
}

const features = [
  {
    icon: Brain,
    color: "#818cf8",
    bg: "rgba(129,140,248,0.12)",
    title: "AI-Native Reconciliation",
    desc: "19 rule types — exact, fuzzy, tolerance, N:M, multi-pass. HODS multi-agent system with 128+ tools across Gemini, Mistral, and OpenRouter providers.",
    badge: "19 rule types",
  },
  {
    icon: Database,
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.12)",
    title: "Browser-Native OLAP",
    desc: "DuckDB-WASM + Apache Arrow zero-copy pipeline. Processes 2M+ transactions in ~4MB buffer. 5–20ms query latency vs 100–500ms for cloud competitors.",
    badge: "5–20ms latency",
  },
  {
    icon: Shield,
    color: "#f43f5e",
    bg: "rgba(244,63,94,0.12)",
    title: "Built-in Fraud Detection",
    desc: "Graphology engine runs PageRank, Louvain community detection, HITS, and betweenness centrality. Detect circular payments, shell companies, anomalous patterns — client-side.",
    badge: "100% client-side",
  },
  {
    icon: FlaskConical,
    color: "#a855f7",
    bg: "rgba(168,85,247,0.12)",
    title: "WASM-Powered ML",
    desc: "Anofox statistical engine (50,000+ series) runs C++ compiled to WASM. Auto-crossing, ARIMA forecasting, regression analysis. Zero server compute needed.",
    badge: "50K+ series",
  },
  {
    icon: MessageSquare,
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.12)",
    title: "AI Agent Chat",
    desc: "PowerBot V2 dual-engine AI assistant. Natural language querying and automated reconciliation. 'Show me unmatched transactions over $50K from Q3.'",
    badge: "Natural language",
  },
  {
    icon: Grid3x3,
    color: "#10b981",
    bg: "rgba(16,185,129,0.12)",
    title: "Enterprise Data Grid",
    desc: "Glide Data Grid renders 2M+ rows with virtualized columns, grouped aggregations, resizable cells, inline editing, and context menus. Zero rendering lag.",
    badge: "2M+ rows",
  },
  {
    icon: Lock,
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.12)",
    title: "Privacy-First Architecture",
    desc: "Financial data never leaves the browser. Supabase sync is entirely opt-in. No competitor — not BlackLine, not Trintech, not FloQast — can offer this guarantee.",
    badge: "Zero data upload",
  },
  {
    icon: Link2,
    color: "#fb923c",
    bg: "rgba(251,146,60,0.12)",
    title: "Deep Integrations",
    desc: "Xero and QuickBooks via Nango OAuth. CSV, Excel, and PDF import. Parquet export for data warehouse pipelines. More connectors added monthly.",
    badge: "Xero · QuickBooks",
  },
  {
    icon: GitBranch,
    color: "#34d399",
    bg: "rgba(52,211,153,0.12)",
    title: "Visual Rules Engine",
    desc: "Build reconciliation rules visually. 19 rule types translated to DuckDB SQL JOINs. Fuzzy matching, soundex, tolerance hierarchies, multi-currency support.",
    badge: "Visual builder",
  },
];

export function FeatureGrid({ darkMode }: FeatureGridProps) {
  return (
    <section
      id="features"
      className="py-24"
      style={{
        background: darkMode ? "#080f1e" : "#f8fafc",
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
            style={{ background: "rgba(6,182,212,0.1)", color: "#06b6d4", border: "1px solid rgba(6,182,212,0.2)" }}
          >
            Platform Features
          </span>
          <h2
            className={darkMode ? "text-white" : "text-slate-900"}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.03em" }}
          >
            Everything your finance team needs,{" "}
            <span style={{ color: "#06b6d4" }}>running in-browser</span>
          </h2>
          <p className={`text-lg mt-4 max-w-2xl mx-auto ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
            Nine powerful capabilities. One platform. No infrastructure to manage.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group relative rounded-2xl p-6 cursor-default"
                style={{
                  background: darkMode ? "rgba(255,255,255,0.03)" : "#ffffff",
                  border: darkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.06)",
                  boxShadow: darkMode ? "none" : "0 1px 3px rgba(0,0,0,0.06)",
                  transition: "all 0.2s ease",
                }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `radial-gradient(ellipse at top left, ${f.bg}, transparent 70%)` }}
                />

                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: f.bg }}
                    >
                      <Icon size={20} color={f.color} />
                    </div>
                    <span
                      className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                      style={{ background: f.bg, color: f.color }}
                    >
                      {f.badge}
                    </span>
                  </div>

                  <h3
                    className={`mb-2 ${darkMode ? "text-white" : "text-slate-900"}`}
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1rem" }}
                  >
                    {f.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
