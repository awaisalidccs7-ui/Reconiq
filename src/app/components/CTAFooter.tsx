import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Zap, Mail, Twitter, Linkedin, Github } from "lucide-react";
import { Link } from "react-router";

interface CTAFooterProps {
  darkMode: boolean;
}

export function CTAFooter({ darkMode }: CTAFooterProps) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  const footerLinks: Record<string, { label: string; to: string }[]> = {
    Product: [
      { label: "Features", to: "/features" },
      { label: "Pricing", to: "/pricing" },
      { label: "Architecture", to: "/architecture" },
      { label: "Benchmarks", to: "/benchmarks" },
    ],
    Company: [
      { label: "About", to: "/" },
      { label: "Blog", to: "/" },
      { label: "Careers", to: "/" },
      { label: "Press", to: "/" },
    ],
    Resources: [
      { label: "Docs", to: "/" },
      { label: "FAQ", to: "/faq" },
      { label: "Community", to: "/" },
      { label: "Status", to: "/" },
    ],
    Legal: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Service", to: "/" },
      { label: "Security", to: "/" },
      { label: "GDPR", to: "/" },
    ],
  };

  return (
    <>
      {/* CTA Section */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #0c1a2e 50%, #0f172a 100%)",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(6,182,212,0.4) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(6,182,212,0.2), transparent)" }}
        />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{ background: "rgba(6,182,212,0.15)", border: "1px solid rgba(6,182,212,0.3)" }}
            >
              <Zap size={14} color="#06b6d4" fill="#06b6d4" />
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                Get started today
              </span>
            </div>

            <h2
              className="text-white mb-6"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(2rem, 5vw, 3.25rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              Ready to reconcile at the{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #06b6d4, #38bdf8)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                speed of thought?
              </span>
            </h2>

            <p className="text-slate-300 text-lg mb-10" style={{ lineHeight: 1.7 }}>
              Join finance teams who've already escaped the BlackLine tax.
              Free forever. No credit card. No upload. No servers.
            </p>

            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl text-white font-semibold"
                style={{ background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.4)" }}
              >
                <span style={{ color: "#10b981" }}>✓</span>
                <span>You're on the list! We'll be in touch shortly.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@company.com"
                  required
                  className="flex-1 px-4 py-3.5 rounded-xl text-sm outline-none"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "white",
                  }}
                />
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white whitespace-nowrap transition-all hover:opacity-90 active:scale-95"
                  style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)", boxShadow: "0 4px 20px rgba(245,158,11,0.4)" }}
                >
                  Start Free
                  <ArrowRight size={14} />
                </button>
              </form>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
              <span>✓ Free forever tier</span>
              <span>✓ No credit card required</span>
              <span>✓ Data stays in your browser</span>
              <span>✓ Same-day setup</span>
            </div>

            <div className="mt-8">
              <Link
                to="/demo"
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors"
              >
                Or book a personalized demo with our team
                <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#030712",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
            {/* Brand */}
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #06b6d4, #0891b2)" }}>
                  <Zap size={14} color="white" fill="white" />
                </div>
                <span className="font-bold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>ReconciQ</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">
                Browser-native account reconciliation. No servers. No uploads. Just results.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Twitter size={13} color="#64748b" />
                </a>
                <a href="#" className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Linkedin size={13} color="#64748b" />
                </a>
                <a href="#" className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Github size={13} color="#64748b" />
                </a>
                <a href="mailto:hello@reconciq.io" className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors">
                  <Mail size={13} color="#64748b" />
                </a>
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-4">{section}</h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            <p>© 2024 ReconciQ, Inc. All rights reserved.</p>
            <p>
              Powered by{" "}
              <span className="text-cyan-600">ReconciQ</span>
              {" · "}
              <Link to="/privacy" className="hover:text-slate-400 transition-colors">Privacy Policy</Link>
              {" · "}
              <Link to="/faq" className="hover:text-slate-400 transition-colors">Terms of Service</Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
