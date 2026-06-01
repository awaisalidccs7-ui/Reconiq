import { motion } from "motion/react";
import { Quote } from "lucide-react";

interface TestimonialsProps {
  darkMode: boolean;
}

const testimonials = [
  {
    quote: "We replaced a $210K BlackLine subscription with ReconciQ in a single afternoon. Our team was reconciling accounts by end of day. The AI matching engine caught three discrepancies our old process had been missing for months.",
    name: "Sarah Chen",
    title: "CFO, Meridian Capital Partners",
    avatar: "SC",
    color: "#06b6d4",
  },
  {
    quote: "The fact that our clients' data never leaves their browser isn't just a privacy win — it's become a genuine competitive advantage when we're pitching audit services. ReconciQ's architecture answers the question before it's asked.",
    name: "Marcus Williams",
    title: "Managing Director, Precision Audit Group",
    avatar: "MW",
    color: "#818cf8",
  },
  {
    quote: "I ran 1.4 million transactions on a 4-year-old laptop, offline, on a flight to Singapore. DuckDB-WASM finished in under a second. I still can't believe this runs in a browser tab.",
    name: "Priya Nair",
    title: "VP Financial Controls, NovaTech Industries",
    avatar: "PN",
    color: "#10b981",
  },
  {
    quote: "The fraud detection graph found a circular payment pattern involving three subsidiaries that our previous system — which costs 8× more — had missed for two quarters. ReconciQ paid for itself in the first week.",
    name: "James O'Sullivan",
    title: "Director of Accounting, Global Retail Corp",
    avatar: "JO",
    color: "#f59e0b",
  },
];

export function Testimonials({ darkMode }: TestimonialsProps) {
  return (
    <section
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
            style={{ background: "rgba(129,140,248,0.1)", color: "#818cf8", border: "1px solid rgba(129,140,248,0.2)" }}
          >
            Customer Stories
          </span>
          <h2
            className={darkMode ? "text-white" : "text-slate-900"}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.03em" }}
          >
            Finance teams love it
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="rounded-2xl p-6"
              style={{
                background: darkMode ? "rgba(255,255,255,0.03)" : "#f8fafc",
                border: darkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.06)",
              }}
            >
              <Quote size={20} style={{ color: t.color, opacity: 0.5 }} className="mb-4" />
              <p className={`text-sm leading-relaxed mb-6 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className={`text-sm font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>{t.name}</p>
                  <p className={`text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>{t.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
