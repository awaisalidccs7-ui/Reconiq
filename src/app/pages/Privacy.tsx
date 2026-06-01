import { useOutletContext } from "react-router";
import { motion } from "motion/react";
import { Shield, Lock, Database, Server, Eye, CheckCircle } from "lucide-react";
import { CTAFooter } from "../components/CTAFooter";

type OutletContext = { darkMode: boolean };

const sections = [
  {
    icon: Database,
    color: "#06b6d4",
    title: "Your data never leaves your device",
    body: [
      "ReconciQ runs entirely inside your browser tab using WebAssembly (WASM). Every query, every reconciliation rule, every AI matching operation executes on your local CPU — not on our infrastructure.",
      "We use DuckDB-WASM for OLAP analytics, Apache Arrow for zero-copy data pipelines, and Anofox WASM for statistical ML. These are compiled C++ and Rust engines running natively in your browser. There is no network call between your transactions and any ReconciQ server.",
    ],
  },
  {
    icon: Lock,
    color: "#10b981",
    title: "How your data is stored locally",
    body: [
      "ReconciQ uses three browser-native storage mechanisms — all private to your browser profile:",
      "• OPFS (Origin Private File System): persistent storage for large datasets. Survives browser restarts. Inaccessible to other websites or extensions.",
      "• IndexedDB: structured metadata, rule configurations, reconciliation state.",
      "• localStorage: UI preferences, session settings.",
      "None of these are accessible to ReconciQ or any third party. They live inside your browser's sandboxed storage partition.",
    ],
  },
  {
    icon: Server,
    color: "#818cf8",
    title: "Optional Supabase cloud sync",
    body: [
      "If you enable cloud sync (disabled by default), ReconciQ uses Supabase to store reconciliation results, audit trails, and team collaboration state. This is strictly opt-in and requires explicit action to enable.",
      "When syncing: all data is encrypted in transit (TLS 1.3) and at rest (AES-256). Supabase is SOC 2 Type II certified. You can disable sync and delete all cloud data at any time from Settings → Data → Delete Cloud Data.",
      "ReconciQ employees cannot access your synced data. Row-level security policies in Supabase ensure your data is scoped exclusively to your organization.",
    ],
  },
  {
    icon: Eye,
    color: "#f59e0b",
    title: "What we do collect",
    body: [
      "We collect minimal telemetry to improve the product. This data is anonymized, aggregated, and never linked to your financial records:",
      "• Feature usage events (e.g. 'rule builder opened', 'AI chat used') — no payloads, no transaction data",
      "• Error traces for debugging — stack traces only, no user data",
      "• Performance metrics — query latency histograms, render frame rates",
      "You can opt out of all telemetry in Settings → Privacy → Disable Telemetry.",
    ],
  },
  {
    icon: Shield,
    color: "#f43f5e",
    title: "AI processing & LLM providers",
    body: [
      "ReconciQ's PowerBot V2 AI agent uses the Vercel AI SDK with multiple LLM providers (Gemini, Mistral, OpenRouter). When you send a query to the AI chat, a prompt is constructed and sent to the LLM provider.",
      "We carefully construct prompts to include only the minimum context needed — typically column names, aggregate statistics, and anonymized transaction IDs. Raw transaction amounts and descriptions are never included in AI prompts unless you explicitly paste them into the chat yourself.",
      "For maximum privacy, you can use our local-only mode (Pro+) which routes AI queries through an on-device model via WebLLM. No data leaves your device.",
    ],
  },
];

const rights = [
  "Access: Request a copy of any data we hold about you",
  "Deletion: Delete your account and all associated data",
  "Portability: Export your reconciliation data in standard formats",
  "Correction: Update any personal information we hold",
  "Opt-out: Disable telemetry, AI features, or cloud sync at any time",
  "Complaints: File a complaint with your local data protection authority",
];

export function Privacy() {
  const { darkMode } = useOutletContext<OutletContext>();

  return (
    <>
      <section
        className="pt-32 pb-24"
        style={{
          background: darkMode ? "#0f172a" : "#ffffff",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-widest"
              style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.25)", color: "#06b6d4" }}
            >
              <Shield size={12} />
              Privacy & Data Architecture
            </div>
            <h1
              className={darkMode ? "text-white" : "text-slate-900"}
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
            >
              Your data is yours.{" "}
              <span style={{ color: "#06b6d4" }}>Always.</span>
            </h1>
            <p className={`text-lg mt-4 ${darkMode ? "text-slate-400" : "text-slate-600"}`} style={{ lineHeight: 1.7 }}>
              ReconciQ is built privacy-first by architecture, not by policy. This page explains
              exactly how your financial data flows — and why it can't reach us even if we wanted it to.
            </p>
            <p className={`text-sm mt-4 ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
              Last updated: January 2024 · Effective: January 1, 2024
            </p>
          </motion.div>

          {/* TL;DR callout */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl p-6 mb-12"
            style={{
              background: "rgba(16,185,129,0.08)",
              border: "1px solid rgba(16,185,129,0.3)",
            }}
          >
            <p className="text-sm font-bold text-emerald-400 mb-3 uppercase tracking-wider">TL;DR</p>
            <ul className="space-y-2">
              {[
                "Your transaction data never leaves your browser. Period.",
                "Cloud sync is opt-in and disabled by default.",
                "We collect only anonymous usage telemetry — no financial data.",
                "You can delete all your data at any time, instantly.",
                "AI prompts are sanitized — raw transactions are never sent to LLMs.",
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle size={14} color="#10b981" className="flex-shrink-0 mt-0.5" />
                  <span className={darkMode ? "text-slate-300" : "text-slate-700"}>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Sections */}
          <div className="space-y-12">
            {sections.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${s.color}15` }}>
                      <Icon size={18} color={s.color} />
                    </div>
                    <h2
                      className={darkMode ? "text-white" : "text-slate-900"}
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.15rem" }}
                    >
                      {s.title}
                    </h2>
                  </div>
                  <div className="space-y-3 pl-12">
                    {s.body.map((para, j) => (
                      <p key={j} className={`text-sm leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                        {para}
                      </p>
                    ))}
                  </div>
                  <div className="mt-8 h-px" style={{ background: darkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)" }} />
                </motion.div>
              );
            })}
          </div>

          {/* Rights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 rounded-2xl p-6"
            style={{
              background: darkMode ? "rgba(255,255,255,0.03)" : "#f8fafc",
              border: darkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <h2
              className={`mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "1.1rem" }}
            >
              Your rights
            </h2>
            <ul className="space-y-2.5">
              {rights.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle size={14} color="#06b6d4" className="flex-shrink-0 mt-0.5" />
                  <span className={darkMode ? "text-slate-300" : "text-slate-700"}>{r}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 text-sm"
            style={{ color: darkMode ? "#64748b" : "#94a3b8" }}
          >
            <p>
              Questions? Contact our Data Protection Officer at{" "}
              <a href="mailto:privacy@reconciq.io" style={{ color: "#06b6d4" }}>
                privacy@reconciq.io
              </a>
              {" "}or write to ReconciQ Inc., 548 Market St, San Francisco, CA 94104.
            </p>
          </motion.div>
        </div>
      </section>
      <CTAFooter darkMode={darkMode} />
    </>
  );
}
