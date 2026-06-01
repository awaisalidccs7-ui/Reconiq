import { motion } from "motion/react";

interface TrustBarProps {
  darkMode: boolean;
}

const companies = [
  "Deloitte", "KPMG", "PwC", "EY", "BDO",
  "Grant Thornton", "RSM", "Mazars", "Crowe",
];

export function TrustBar({ darkMode }: TrustBarProps) {
  return (
    <section
      className="py-12 border-y"
      style={{
        background: darkMode ? "#0f172a" : "#f8fafc",
        borderColor: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs font-semibold uppercase tracking-widest mb-8"
          style={{ color: darkMode ? "#64748b" : "#94a3b8" }}
        >
          Trusted by finance teams at leading firms
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-8">
          {companies.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="flex items-center justify-center px-5 py-2.5 rounded-xl transition-all hover:scale-105"
              style={{
                background: darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
                border: darkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <span
                className="text-sm font-semibold tracking-tight"
                style={{ color: darkMode ? "#475569" : "#94a3b8" }}
              >
                {name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
