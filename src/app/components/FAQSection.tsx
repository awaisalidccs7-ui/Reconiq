import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

interface FAQSectionProps {
  darkMode: boolean;
}

const faqs = [
  {
    q: "How is ReconciQ different from BlackLine or Trintech?",
    a: "BlackLine and Trintech are cloud monoliths built in the early 2000s. Your financial data is uploaded to their servers, query latency is 100–500ms, implementation takes 3–12 months, and costs start at $35K/year. ReconciQ runs entirely in your browser using DuckDB-WASM. Data never leaves your device, query latency is 5–20ms, setup takes one afternoon, and we start at free.",
  },
  {
    q: "Is my financial data safe?",
    a: "Your data never leaves your browser. All processing — reconciliation, AI matching, fraud detection, ML forecasting — happens locally using WebAssembly. We physically cannot see your data. The only time data touches any server is if you explicitly opt in to Supabase cloud sync for team collaboration, and even then it's encrypted in transit and at rest.",
  },
  {
    q: "How does AI matching actually work?",
    a: "Our HODS multi-agent system uses 9 specialist AI agents (matcher, anomaly, forecaster, chart, analyst, auditor, connector, teacher, debugger) coordinated via the Vercel AI SDK v6. Matching uses 19 rule types: exact match, fuzzy string similarity, amount tolerance, N:M multi-row matching, soundex phonetic matching, multi-currency normalization, and more. Rules are translated to DuckDB SQL JOINs and executed at WASM speed.",
  },
  {
    q: "Can I use it offline?",
    a: "Yes, completely. ReconciQ was designed offline-first. OPFS (Origin Private File System) provides persistent browser-native storage, so your reconciliation state survives browser restarts without any server. You can reconcile on a plane, in a data-restricted environment, or on a client site with no internet. When you reconnect, optional Supabase sync picks up any changes.",
  },
  {
    q: "What ERPs and data sources do you support?",
    a: "Currently: Xero and QuickBooks Online via Nango OAuth (more ERP connectors in progress). For everything else: CSV, Excel (.xlsx), and PDF import are all supported. We export to CSV, Excel, and Parquet for data warehouse pipelines. SAP, Oracle NetSuite, and Sage connectors are on the roadmap.",
  },
  {
    q: "How large a dataset can ReconciQ handle?",
    a: "DuckDB-WASM processes 2M+ transactions in approximately 4MB of buffer memory. The Glide Data Grid renders 2M+ rows with virtualized columns and zero frame-rate degradation. Query latency stays 5–20ms even on large datasets because all compute runs on-device. Practical limits depend on your browser's available RAM — modern laptops handle 10M+ rows comfortably.",
  },
  {
    q: "What's the Enterprise plan, and do you offer on-premise?",
    a: "Enterprise includes unlimited transactions, SOC 2 Type II compliance, SSO/SAML authentication, custom rule types, dedicated SLAs, white-label options, and a dedicated account manager. On-premise deployment is available — since ReconciQ is browser-native, the entire app can be served from your internal infrastructure with zero cloud dependency. Contact us for pricing.",
  },
  {
    q: "How does billing work for the Pro plan?",
    a: "Pro is $29/month billed monthly, or $24/month billed annually. The transaction limit (100K/month) resets at the start of each billing period. Overages beyond 100K transactions unlock automatically at $0.0002 per additional transaction. Cancel anytime — no contracts, no lock-in.",
  },
];

export function FAQSection({ darkMode }: FAQSectionProps) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-24"
      style={{
        background: darkMode ? "#080f1e" : "#f8fafc",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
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
            FAQ
          </span>
          <h2
            className={darkMode ? "text-white" : "text-slate-900"}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.03em" }}
          >
            Everything you wanted to ask
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl overflow-hidden"
              style={{
                background: darkMode ? "rgba(255,255,255,0.03)" : "#ffffff",
                border: open === i
                  ? "1px solid rgba(6,182,212,0.4)"
                  : darkMode
                  ? "1px solid rgba(255,255,255,0.07)"
                  : "1px solid rgba(0,0,0,0.06)",
                transition: "border-color 0.2s",
              }}
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span
                  className={`text-sm font-semibold pr-4 ${darkMode ? "text-white" : "text-slate-900"}`}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  size={16}
                  className="flex-shrink-0 transition-transform duration-200"
                  style={{
                    color: open === i ? "#06b6d4" : darkMode ? "#475569" : "#94a3b8",
                    transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ overflow: "hidden" }}
                  >
                    <p
                      className={`px-5 pb-5 text-sm leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}
                    >
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
