import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router";

interface HeroProps {
  darkMode: boolean;
}

const leftTxns = [
  { id: "TX-4821", amount: "$142,500.00", desc: "Wire Transfer - ACH" },
  { id: "TX-4822", amount: "$8,750.25", desc: "Invoice #INV-2024-889" },
  { id: "TX-4823", amount: "$230,000.00", desc: "Payroll Run Q4" },
  { id: "TX-4824", amount: "$17,340.00", desc: "Vendor Payment - ACME" },
  { id: "TX-4825", amount: "$55,200.00", desc: "Credit Card Settlement" },
  { id: "TX-4826", amount: "$3,875.50", desc: "Expense Reimbursement" },
];

const rightTxns = [
  { id: "BNK-9901", amount: "$142,500.00", desc: "Incoming Wire" },
  { id: "BNK-9902", amount: "$8,750.25", desc: "Customer Payment" },
  { id: "BNK-9903", amount: "$230,000.00", desc: "Payroll Disbursement" },
  { id: "BNK-9904", amount: "$17,340.00", desc: "Supplier ACH Debit" },
  { id: "BNK-9905", amount: "$55,200.00", desc: "Card Processing" },
  { id: "BNK-9906", amount: "$3,875.50", desc: "Employee Expense" },
];

const matchPairs = [0, 1, 2, 3, 4, 5];

export function Hero({ darkMode }: HeroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const animFrameRef = useRef<number>(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    matchPairs.forEach((_, i) => {
      const t = setTimeout(() => {
        setMatchedPairs((prev) => [...prev, i]);
      }, 800 + i * 600);
      timers.push(t);
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let tick = 0;

    const draw = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const rowH = canvas.height / (leftTxns.length + 1);
      const leftX = canvas.width * 0.03;
      const rightX = canvas.width * 0.97;

      matchedPairs.forEach((idx) => {
        const y = rowH * (idx + 1);
        const pulse = 0.6 + 0.4 * Math.sin(tick * 0.04 + idx);

        const grad = ctx.createLinearGradient(leftX, y, rightX, y);
        grad.addColorStop(0, `rgba(6,182,212,${pulse * 0.9})`);
        grad.addColorStop(0.5, `rgba(6,182,212,${pulse})`);
        grad.addColorStop(1, `rgba(6,182,212,${pulse * 0.9})`);

        ctx.beginPath();
        ctx.moveTo(leftX, y);
        ctx.lineTo(rightX, y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(6,182,212,0.8)";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(leftX, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6,182,212,${pulse})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#06b6d4";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(rightX, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6,182,212,${pulse})`;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      tick++;
      animFrameRef.current = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [matchedPairs, darkMode]);

  const stats = [
    { value: "2M+", label: "Transactions/second" },
    { value: "5ms", label: "Query latency" },
    { value: "100%", label: "Browser-native" },
    { value: "$0", label: "To get started" },
  ];

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{
        background: darkMode
          ? "linear-gradient(135deg, #0f172a 0%, #0c1a2e 50%, #0f172a 100%)"
          : "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(6,182,212,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.3) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 60%, rgba(6,182,212,0.15), transparent)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-widest"
              style={{ background: "rgba(6,182,212,0.15)", border: "1px solid rgba(6,182,212,0.4)", color: "#06b6d4" }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Browser-Native OLAP · No Servers Required
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white mb-6"
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: "clamp(2.2rem, 5vw, 3.75rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
              }}
            >
              Reconcile at the{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #06b6d4, #22d3ee)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Speed of Thought
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-slate-300 mb-8 max-w-xl"
              style={{ lineHeight: 1.7 }}
            >
              The only AI-powered account reconciliation platform that runs entirely in your browser.
              DuckDB-WASM processes 2M+ transactions client-side — no uploads, no servers, 5ms query latency.
              BlackLine takes 12 months to implement. ReconciQ takes one afternoon.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link
                to="/pricing"
                className="group flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-bold text-white transition-all hover:opacity-90 active:scale-95 shadow-lg"
                style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)", boxShadow: "0 4px 24px rgba(245,158,11,0.4)" }}
              >
                Start Free Trial
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/demo"
                className="group flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white transition-all hover:bg-white/15"
                style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                <Play size={14} fill="white" />
                Book a Demo
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="text-center"
                >
                  <div
                    className="text-2xl font-bold mb-0.5"
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      background: "linear-gradient(90deg, #06b6d4, #38bdf8)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-slate-400">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Transaction matching visualization */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="relative"
          >
            <div
              className="rounded-2xl overflow-hidden relative"
              style={{
                background: "rgba(15,23,42,0.8)",
                border: "1px solid rgba(6,182,212,0.25)",
                boxShadow: "0 0 60px rgba(6,182,212,0.1), 0 20px 60px rgba(0,0,0,0.5)",
              }}
            >
              {/* Window chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
                <span className="ml-3 text-xs text-slate-500 font-mono">ReconciQ — AI Reconciliation Engine</span>
              </div>

              {/* Matching visualization */}
              <div className="p-4 relative">
                <div className="flex gap-2 mb-2">
                  <div className="flex-1 text-center text-xs font-semibold text-cyan-400 uppercase tracking-wider">GL Entries</div>
                  <div className="w-16" />
                  <div className="flex-1 text-center text-xs font-semibold text-cyan-400 uppercase tracking-wider">Bank Feed</div>
                </div>

                <div className="relative">
                  {/* Canvas overlay for matching lines */}
                  <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    style={{ zIndex: 10 }}
                  />

                  <div className="flex gap-2">
                    {/* Left column */}
                    <div className="flex-1 flex flex-col gap-1.5">
                      {leftTxns.map((tx, i) => (
                        <motion.div
                          key={tx.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + i * 0.1 }}
                          className="p-2 rounded-lg text-left transition-all"
                          style={{
                            background: matchedPairs.includes(i)
                              ? "rgba(6,182,212,0.15)"
                              : "rgba(255,255,255,0.05)",
                            border: matchedPairs.includes(i)
                              ? "1px solid rgba(6,182,212,0.5)"
                              : "1px solid rgba(255,255,255,0.08)",
                          }}
                        >
                          <div className="text-xs font-mono text-slate-400">{tx.id}</div>
                          <div className="text-xs font-semibold text-white">{tx.amount}</div>
                        </motion.div>
                      ))}
                    </div>

                    {/* Match status column */}
                    <div className="w-16 flex flex-col gap-1.5 items-center justify-around py-1">
                      {matchPairs.map((_, i) => (
                        <motion.div
                          key={i}
                          initial={{ scale: 0 }}
                          animate={{ scale: matchedPairs.includes(i) ? 1 : 0 }}
                          transition={{ type: "spring", stiffness: 300, delay: 0 }}
                          className="w-4 h-4 rounded-full flex items-center justify-center text-white"
                          style={{ background: "#06b6d4", fontSize: "8px", fontWeight: 700 }}
                        >
                          ✓
                        </motion.div>
                      ))}
                    </div>

                    {/* Right column */}
                    <div className="flex-1 flex flex-col gap-1.5">
                      {rightTxns.map((tx, i) => (
                        <motion.div
                          key={tx.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 + i * 0.1 }}
                          className="p-2 rounded-lg text-right transition-all"
                          style={{
                            background: matchedPairs.includes(i)
                              ? "rgba(6,182,212,0.15)"
                              : "rgba(255,255,255,0.05)",
                            border: matchedPairs.includes(i)
                              ? "1px solid rgba(6,182,212,0.5)"
                              : "1px solid rgba(255,255,255,0.08)",
                          }}
                        >
                          <div className="text-xs font-mono text-slate-400">{tx.id}</div>
                          <div className="text-xs font-semibold text-white">{tx.amount}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Status bar */}
                <div
                  className="mt-3 p-2.5 rounded-lg flex items-center justify-between text-xs"
                  style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)" }}
                >
                  <span className="text-cyan-400">
                    AI matched {matchedPairs.length}/{leftTxns.length} transactions
                  </span>
                  <span className="text-slate-400 font-mono">~7ms</span>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl text-xs font-semibold text-white"
              style={{
                background: "linear-gradient(135deg, #0f172a, #1e293b)",
                border: "1px solid rgba(6,182,212,0.4)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            >
              <div className="text-cyan-400">DuckDB-WASM</div>
              <div className="text-slate-400">Runs in your browser</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
