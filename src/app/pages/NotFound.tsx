import { useOutletContext, Link } from "react-router";
import { motion } from "motion/react";
import { ArrowLeft, Zap } from "lucide-react";

type OutletContext = { darkMode: boolean };

export function NotFound() {
  const { darkMode } = useOutletContext<OutletContext>();
  return (
    <section
      className="min-h-screen flex items-center justify-center"
      style={{ background: darkMode ? "#0f172a" : "#ffffff", fontFamily: "'Inter', sans-serif" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center px-4"
      >
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(6,182,212,0.12)" }}>
          <Zap size={28} color="#06b6d4" />
        </div>
        <h1
          className={darkMode ? "text-white" : "text-slate-900"}
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "4rem", fontWeight: 800, lineHeight: 1 }}
        >
          404
        </h1>
        <p className={`text-lg mt-3 mb-8 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
          This page doesn't exist — but your reconciliation does.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white hover:opacity-90 transition-all"
          style={{ background: "linear-gradient(135deg, #06b6d4, #0891b2)" }}
        >
          <ArrowLeft size={14} />
          Back to ReconciQ
        </Link>
      </motion.div>
    </section>
  );
}
