import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Moon, Sun, Menu, X, Zap } from "lucide-react";
import { Link, useLocation } from "react-router";

interface NavbarProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const navLinks = [
  { label: "Features", to: "/features" },
  { label: "Architecture", to: "/architecture" },
  { label: "Benchmarks", to: "/benchmarks" },
  { label: "Pricing", to: "/pricing" },
  { label: "FAQ", to: "/faq" },
];

export function Navbar({ darkMode, toggleDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const isActive = (to: string) => pathname === to;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? "bg-slate-900/80 backdrop-blur-xl border-b border-white/10 shadow-lg"
            : "bg-white/80 backdrop-blur-xl border-b border-slate-200/80 shadow-lg"
          : "bg-transparent"
      }`}
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #06b6d4, #0891b2)" }}
            >
              <Zap size={16} color="white" fill="white" />
            </div>
            <span
              className={`text-xl font-bold ${darkMode ? "text-white" : "text-slate-900"}`}
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: "-0.02em" }}
            >
              ReconciQ
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => {
              const active = isActive(l.to);
              return (
                <Link
                  key={l.to}
                  to={l.to}
                  className="relative px-3 py-2 text-sm font-medium rounded-lg transition-colors"
                  style={{
                    color: active
                      ? "#06b6d4"
                      : darkMode
                      ? "#94a3b8"
                      : "#64748b",
                    background: active
                      ? "rgba(6,182,212,0.1)"
                      : "transparent",
                  }}
                >
                  {l.label}
                  {active && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                      style={{ background: "#06b6d4" }}
                    />
                  )}
                </Link>
              );
            })}
            <a
              href="https://docs.reconciq.io"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 text-sm font-medium rounded-lg transition-colors"
              style={{ color: darkMode ? "#94a3b8" : "#64748b" }}
            >
              Docs ↗
            </a>
          </div>

          {/* Right controls */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleDarkMode}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                darkMode ? "text-slate-300 hover:bg-white/10" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link
              to="/demo"
              className="px-4 py-2 text-sm font-semibold rounded-lg transition-all"
              style={{
                background: isActive("/demo")
                  ? "rgba(6,182,212,0.15)"
                  : darkMode
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(0,0,0,0.05)",
                color: isActive("/demo") ? "#06b6d4" : darkMode ? "#e2e8f0" : "#374151",
                border: darkMode ? "1px solid rgba(255,255,255,0.12)" : "1px solid rgba(0,0,0,0.1)",
              }}
            >
              Book Demo
            </Link>
            <Link
              to="/pricing"
              className="px-4 py-2 text-sm font-semibold rounded-lg text-white transition-all hover:opacity-90 active:scale-95"
              style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}
            >
              Start Free
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                darkMode ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden border-t ${
              darkMode ? "bg-slate-900/95 border-white/10" : "bg-white/95 border-slate-200"
            }`}
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((l) => {
                const active = isActive(l.to);
                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2.5 text-sm font-medium rounded-lg"
                    style={{
                      color: active ? "#06b6d4" : darkMode ? "#94a3b8" : "#64748b",
                      background: active ? "rgba(6,182,212,0.1)" : "transparent",
                    }}
                  >
                    {l.label}
                  </Link>
                );
              })}
              <a
                href="https://docs.reconciq.io"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium"
                style={{ color: darkMode ? "#94a3b8" : "#64748b" }}
              >
                Docs ↗
              </a>
              <Link
                to="/demo"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium"
                style={{ color: isActive("/demo") ? "#06b6d4" : darkMode ? "#94a3b8" : "#64748b" }}
              >
                Book Demo
              </Link>
              <Link
                to="/pricing"
                onClick={() => setMobileOpen(false)}
                className="mt-2 px-4 py-2.5 text-sm font-semibold rounded-lg text-white text-center"
                style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)" }}
              >
                Start Free Trial
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
