import { motion } from "motion/react";
import { Check, Zap } from "lucide-react";

interface PricingSectionProps {
  darkMode: boolean;
}

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    desc: "For solo finance professionals and small teams exploring modern reconciliation.",
    color: "#10b981",
    features: [
      "Up to 10,000 transactions/month",
      "CSV & Excel import",
      "5 reconciliation rule types",
      "Basic AI matching",
      "DuckDB-WASM engine",
      "Local OPFS storage",
      "Export to CSV/Parquet",
      "Community support",
    ],
    cta: "Get Started Free",
    ctaStyle: { background: "rgba(16,185,129,0.15)", color: "#10b981", border: "1px solid rgba(16,185,129,0.4)" },
    popular: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    desc: "For finance teams who want AI-powered reconciliation at full power.",
    color: "#06b6d4",
    features: [
      "Up to 100,000 transactions/month",
      "All 19 reconciliation rule types",
      "PowerBot V2 AI Agent Chat",
      "Fraud detection graph engine",
      "Xero & QuickBooks integration",
      "ARIMA + regression ML",
      "2M+ row data grid",
      "Priority email support",
      "Supabase cloud sync",
      "Audit trail & version history",
    ],
    cta: "Start Pro Trial",
    ctaStyle: {
      background: "linear-gradient(135deg, #06b6d4, #0891b2)",
      color: "white",
      boxShadow: "0 4px 24px rgba(6,182,212,0.35)",
    },
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "talk to us",
    desc: "For large finance departments, accounting firms, and compliance-sensitive organizations.",
    color: "#f59e0b",
    features: [
      "Unlimited transactions",
      "On-premise deployment option",
      "SSO / SAML authentication",
      "SOC 2 Type II compliance",
      "Custom rule types & workflows",
      "Dedicated SLA & uptime guarantee",
      "White-label options",
      "Custom integrations via Nango",
      "Dedicated account manager",
      "Security questionnaire support",
    ],
    cta: "Book a Demo",
    ctaStyle: {
      background: "linear-gradient(135deg, #f59e0b, #d97706)",
      color: "white",
      boxShadow: "0 4px 24px rgba(245,158,11,0.3)",
    },
    popular: false,
  },
];

export function PricingSection({ darkMode }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="py-24"
      style={{
        background: darkMode ? "#080f1e" : "#f8fafc",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ background: "rgba(245,158,11,0.1)", color: "#f59e0b", border: "1px solid rgba(245,158,11,0.2)" }}
          >
            Pricing
          </span>
          <h2
            className={darkMode ? "text-white" : "text-slate-900"}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.03em" }}
          >
            Pricing that makes BlackLine blush
          </h2>
          <p className={`text-lg mt-4 max-w-2xl mx-auto ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
            No setup fees. No per-seat pricing surprises. Cancel anytime.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="relative rounded-2xl p-6 flex flex-col"
              style={{
                background: tier.popular
                  ? darkMode
                    ? "linear-gradient(135deg, rgba(6,182,212,0.12), rgba(15,23,42,0.9))"
                    : "linear-gradient(135deg, rgba(6,182,212,0.08), white)"
                  : darkMode
                  ? "rgba(255,255,255,0.03)"
                  : "#ffffff",
                border: tier.popular
                  ? "2px solid rgba(6,182,212,0.5)"
                  : darkMode
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid rgba(0,0,0,0.06)",
                boxShadow: tier.popular
                  ? "0 0 40px rgba(6,182,212,0.15)"
                  : darkMode
                  ? "none"
                  : "0 1px 3px rgba(0,0,0,0.06)",
              }}
            >
              {tier.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1"
                  style={{ background: "linear-gradient(135deg, #06b6d4, #0891b2)" }}
                >
                  <Zap size={10} fill="white" />
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <span
                  className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold mb-3"
                  style={{ background: `${tier.color}15`, color: tier.color }}
                >
                  {tier.name}
                </span>
                <div className="flex items-end gap-1 mb-1">
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: tier.price === "Custom" ? "2rem" : "2.5rem",
                      fontWeight: 800,
                      color: tier.color,
                      lineHeight: 1,
                    }}
                  >
                    {tier.price}
                  </span>
                  <span className={`text-sm pb-1 ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                    /{tier.period}
                  </span>
                </div>
                <p className={`text-sm mt-2 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>{tier.desc}</p>
              </div>

              <ul className="space-y-2.5 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={14} color={tier.color} className="flex-shrink-0 mt-0.5" />
                    <span className={darkMode ? "text-slate-300" : "text-slate-700"}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                className="w-full py-3 rounded-xl text-sm font-bold transition-all hover:opacity-90 active:scale-95"
                style={tier.ctaStyle}
              >
                {tier.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className={`text-center text-sm mt-8 ${darkMode ? "text-slate-500" : "text-slate-400"}`}
        >
          All plans include DuckDB-WASM, offline capability, and zero data upload. Credit card not required for Free tier.
        </motion.p>
      </div>
    </section>
  );
}
