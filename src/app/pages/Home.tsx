import { useOutletContext, Link } from "react-router";
import { motion } from "motion/react";
import { Hero } from "../components/Hero";
import { TrustBar } from "../components/TrustBar";
import { ProblemSection } from "../components/ProblemSection";
import { ArrowRight, Zap, Shield, BarChart3, DollarSign, HelpCircle } from "lucide-react";

type OutletContext = { darkMode: boolean };

const quickLinks = [
  { to: "/features", icon: Zap, label: "Platform Features", desc: "AI engine, data grid, fraud detection", color: "#06b6d4" },
  { to: "/architecture", icon: Shield, label: "Architecture", desc: "How browser-native OLAP works", color: "#818cf8" },
  { to: "/benchmarks", icon: BarChart3, label: "Benchmarks", desc: "vs BlackLine & Trintech", color: "#10b981" },
  { to: "/pricing", icon: DollarSign, label: "Pricing", desc: "Free tier + Pro at $29/mo", color: "#f59e0b" },
  { to: "/faq", icon: HelpCircle, label: "FAQ", desc: "Common questions answered", color: "#f43f5e" },
];

export function Home() {
  const { darkMode } = useOutletContext<OutletContext>();
  return (
    <>
      <Hero darkMode={darkMode} />
      <TrustBar darkMode={darkMode} />
      <ProblemSection darkMode={darkMode} />

      {/* Quick-nav cards into other pages */}
      <section
        className="py-20"
        style={{
          background: darkMode ? "#080f1e" : "#f8fafc",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-semibold uppercase tracking-widest text-center mb-8"
            style={{ color: darkMode ? "#475569" : "#94a3b8" }}
          >
            Explore the platform
          </motion.p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickLinks.map((l, i) => {
              const Icon = l.icon;
              return (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  whileHover={{ y: -3, transition: { duration: 0.15 } }}
                >
                  <Link
                    to={l.to}
                    className="group flex items-center gap-4 p-4 rounded-2xl transition-all"
                    style={{
                      background: darkMode ? "rgba(255,255,255,0.03)" : "#ffffff",
                      border: darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.07)",
                      display: "flex",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${l.color}15` }}
                    >
                      <Icon size={18} color={l.color} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>{l.label}</p>
                      <p className={`text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>{l.desc}</p>
                    </div>
                    <ArrowRight size={14} color={l.color} className="flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
