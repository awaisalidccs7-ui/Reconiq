import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Database, MessageSquare, GitBranch, BarChart3, Shield } from "lucide-react";

interface ProductDemoProps {
  darkMode: boolean;
}

const tabs = [
  { id: "grid", icon: Database, label: "Data Grid", color: "#06b6d4" },
  { id: "ai", icon: MessageSquare, label: "AI Chat", color: "#818cf8" },
  { id: "rules", icon: GitBranch, label: "Rule Builder", color: "#10b981" },
  { id: "dashboard", icon: BarChart3, label: "Dashboard", color: "#f59e0b" },
  { id: "fraud", icon: Shield, label: "Fraud Graph", color: "#f43f5e" },
];

const transactions = [
  { id: "TX-001", date: "2024-01-15", desc: "Wire Transfer – ACME Corp", debit: "$142,500.00", credit: "", status: "matched" },
  { id: "TX-002", date: "2024-01-15", desc: "Invoice #INV-2024-889", debit: "", credit: "$8,750.25", status: "matched" },
  { id: "TX-003", date: "2024-01-16", desc: "Payroll Run Q4", debit: "$230,000.00", credit: "", status: "matched" },
  { id: "TX-004", date: "2024-01-17", desc: "Vendor Payment – GlobalSupply", debit: "$17,340.00", credit: "", status: "unmatched" },
  { id: "TX-005", date: "2024-01-17", desc: "Credit Card Settlement", debit: "", credit: "$55,200.00", status: "matched" },
  { id: "TX-006", date: "2024-01-18", desc: "Expense Reimbursement", debit: "$3,875.50", credit: "", status: "review" },
];

const chatMessages = [
  { role: "user", text: "Show me unmatched transactions over $10,000 from this month" },
  { role: "ai", text: "Found 3 unmatched transactions over $10,000 in January 2024:\n\n• TX-004 — $17,340.00 (Vendor Payment – GlobalSupply, Jan 17)\n• TX-007 — $43,200.00 (Lease Payment – 123 Main St, Jan 19)\n• TX-012 — $11,500.00 (Consulting Invoice #C-2024-44, Jan 22)\n\nTotal exposure: $71,040.00. Want me to investigate the common patterns?" },
  { role: "user", text: "Why is TX-004 unmatched?" },
  { role: "ai", text: "TX-004 ($17,340.00, GlobalSupply) is unmatched because the bank statement shows $17,340.50 — a $0.50 discrepancy, likely a bank fee. I can create a tolerance rule to auto-match within $1.00. Shall I apply it?" },
];

const rules = [
  { name: "Exact Match", type: "EXACT", fields: "Amount + Description", status: "active", matched: 1847 },
  { name: "Amount Tolerance ±$1", type: "TOLERANCE", fields: "Amount ±$1.00", status: "active", matched: 234 },
  { name: "Fuzzy Description", type: "FUZZY", fields: "Description similarity >85%", status: "active", matched: 89 },
  { name: "N:M Invoice Grouping", type: "N:M", fields: "Sum of invoices → payment", status: "active", matched: 43 },
];

function GridDemo({ darkMode }: { darkMode: boolean }) {
  return (
    <div className="overflow-auto">
      <table className="w-full text-xs" style={{ fontFamily: "monospace" }}>
        <thead>
          <tr style={{ background: darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)" }}>
            {["ID", "Date", "Description", "Debit", "Credit", "Status"].map((h) => (
              <th key={h} className="px-3 py-2 text-left font-semibold" style={{ color: darkMode ? "#64748b" : "#94a3b8", whiteSpace: "nowrap" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx, i) => (
            <tr
              key={tx.id}
              style={{
                borderTop: darkMode ? "1px solid rgba(255,255,255,0.04)" : "1px solid rgba(0,0,0,0.04)",
                background: i % 2 === 0 ? "transparent" : darkMode ? "rgba(255,255,255,0.015)" : "rgba(0,0,0,0.01)",
              }}
            >
              <td className="px-3 py-2" style={{ color: "#06b6d4" }}>{tx.id}</td>
              <td className="px-3 py-2" style={{ color: darkMode ? "#64748b" : "#94a3b8" }}>{tx.date}</td>
              <td className="px-3 py-2" style={{ color: darkMode ? "#cbd5e1" : "#475569", maxWidth: "180px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{tx.desc}</td>
              <td className="px-3 py-2 text-right" style={{ color: "#f43f5e" }}>{tx.debit}</td>
              <td className="px-3 py-2 text-right" style={{ color: "#10b981" }}>{tx.credit}</td>
              <td className="px-3 py-2">
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-semibold"
                  style={{
                    background: tx.status === "matched" ? "rgba(16,185,129,0.15)" : tx.status === "unmatched" ? "rgba(244,63,94,0.15)" : "rgba(245,158,11,0.15)",
                    color: tx.status === "matched" ? "#10b981" : tx.status === "unmatched" ? "#f43f5e" : "#f59e0b",
                  }}
                >
                  {tx.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div
        className="px-4 py-2 flex items-center justify-between text-xs"
        style={{ borderTop: darkMode ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)", color: darkMode ? "#475569" : "#94a3b8" }}
      >
        <span>Showing 6 of 2,147,483 rows</span>
        <span style={{ color: "#06b6d4" }}>Query: 7ms · DuckDB-WASM</span>
      </div>
    </div>
  );
}

function AIDemo({ darkMode }: { darkMode: boolean }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {chatMessages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className="max-w-xs rounded-xl px-4 py-2.5 text-xs leading-relaxed"
              style={{
                background: msg.role === "user"
                  ? "linear-gradient(135deg, #06b6d4, #0891b2)"
                  : darkMode ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.05)",
                color: msg.role === "user" ? "white" : darkMode ? "#cbd5e1" : "#374151",
                whiteSpace: "pre-line",
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>
      <div
        className="p-3 border-t"
        style={{ borderColor: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)" }}
      >
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
          style={{ background: darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)", color: darkMode ? "#64748b" : "#94a3b8" }}
        >
          Ask PowerBot V2 anything...
        </div>
      </div>
    </div>
  );
}

function RulesDemo({ darkMode }: { darkMode: boolean }) {
  return (
    <div className="p-4 space-y-3">
      {rules.map((rule) => (
        <div
          key={rule.name}
          className="flex items-center justify-between p-3 rounded-xl"
          style={{
            background: darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)",
            border: darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.06)",
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="px-2 py-0.5 rounded text-xs font-mono font-bold"
              style={{ background: "rgba(6,182,212,0.15)", color: "#06b6d4" }}
            >
              {rule.type}
            </span>
            <div>
              <p className={`text-xs font-semibold ${darkMode ? "text-white" : "text-slate-800"}`}>{rule.name}</p>
              <p className={`text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>{rule.fields}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold" style={{ color: "#10b981" }}>{rule.matched.toLocaleString()} matched</p>
            <p className="text-xs text-emerald-500">● active</p>
          </div>
        </div>
      ))}
      <div
        className="p-3 rounded-xl border-2 border-dashed text-center text-xs cursor-pointer"
        style={{ borderColor: "rgba(6,182,212,0.3)", color: "#06b6d4" }}
      >
        + Add New Rule
      </div>
    </div>
  );
}

function DashboardDemo({ darkMode }: { darkMode: boolean }) {
  const stats = [
    { label: "Total Transactions", value: "2,147,483", delta: "+12.4%", color: "#06b6d4" },
    { label: "Matched", value: "2,139,451", delta: "99.6%", color: "#10b981" },
    { label: "Unmatched", value: "8,032", delta: "-43%", color: "#f43f5e" },
    { label: "Exceptions", value: "1,247", delta: "Review", color: "#f59e0b" },
  ];
  return (
    <div className="p-4">
      <div className="grid grid-cols-2 gap-3 mb-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl p-3"
            style={{ background: darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)", border: darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.06)" }}
          >
            <p className={`text-xs mb-1 ${darkMode ? "text-slate-500" : "text-slate-400"}`}>{s.label}</p>
            <p className="text-lg font-bold" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", color: s.color, lineHeight: 1 }}>{s.value}</p>
            <p className="text-xs mt-1" style={{ color: s.color }}>{s.delta}</p>
          </div>
        ))}
      </div>
      {/* Simple bar chart */}
      <div
        className="rounded-xl p-3"
        style={{ background: darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)", border: darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.06)" }}
      >
        <p className={`text-xs mb-3 ${darkMode ? "text-slate-500" : "text-slate-400"}`}>Match rate — last 7 days</p>
        <div className="flex items-end gap-1.5 h-14">
          {[88, 91, 94, 89, 97, 99, 99.6].map((v, i) => (
            <div key={i} className="flex-1 rounded-sm" style={{ height: `${v}%`, background: `rgba(6,182,212,${0.4 + i * 0.09})`, minHeight: "4px" }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function FraudDemo({ darkMode }: { darkMode: boolean }) {
  const nodes = [
    { x: 50, y: 50, r: 12, label: "Corp A", color: "#f43f5e", suspicious: true },
    { x: 150, y: 80, r: 9, label: "Shell B", color: "#f43f5e", suspicious: true },
    { x: 250, y: 50, r: 10, label: "Vendor C", color: "#06b6d4", suspicious: false },
    { x: 100, y: 160, r: 8, label: "LLC D", color: "#f59e0b", suspicious: true },
    { x: 200, y: 150, r: 11, label: "Bank E", color: "#10b981", suspicious: false },
    { x: 300, y: 120, r: 7, label: "Acct F", color: "#06b6d4", suspicious: false },
  ];
  const edges = [
    [0, 1], [1, 3], [3, 0], [0, 2], [1, 4], [4, 5], [2, 5],
  ];
  return (
    <div className="p-4">
      <div
        className="rounded-xl overflow-hidden mb-3"
        style={{ background: darkMode ? "rgba(0,0,0,0.3)" : "rgba(0,0,0,0.04)", border: darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.06)" }}
      >
        <svg viewBox="0 0 350 220" className="w-full" style={{ maxHeight: "180px" }}>
          {edges.map(([a, b], i) => (
            <line
              key={i}
              x1={nodes[a].x} y1={nodes[a].y}
              x2={nodes[b].x} y2={nodes[b].y}
              stroke={nodes[a].suspicious && nodes[b].suspicious ? "#f43f5e" : "rgba(100,116,139,0.5)"}
              strokeWidth={nodes[a].suspicious && nodes[b].suspicious ? 2 : 1}
              strokeDasharray={nodes[a].suspicious && nodes[b].suspicious ? "4 2" : ""}
            />
          ))}
          {nodes.map((n, i) => (
            <g key={i}>
              <circle cx={n.x} cy={n.y} r={n.r} fill={`${n.color}30`} stroke={n.color} strokeWidth={1.5} />
              {n.suspicious && <circle cx={n.x} cy={n.y} r={n.r + 4} fill="none" stroke={n.color} strokeWidth={0.5} strokeDasharray="2 2" />}
              <text x={n.x} y={n.y + n.r + 12} textAnchor="middle" style={{ fontSize: "8px", fill: darkMode ? "#94a3b8" : "#64748b" }}>{n.label}</text>
            </g>
          ))}
        </svg>
      </div>
      <div
        className="p-3 rounded-xl text-xs"
        style={{ background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.3)" }}
      >
        <p className="font-bold text-red-400 mb-1">⚠ Circular Payment Detected</p>
        <p style={{ color: darkMode ? "#94a3b8" : "#64748b" }}>Corp A → Shell B → LLC D → Corp A · Total: $847,500 · PageRank score: 0.89</p>
      </div>
    </div>
  );
}

export function ProductDemo({ darkMode }: ProductDemoProps) {
  const [activeTab, setActiveTab] = useState("grid");

  const renderContent = () => {
    switch (activeTab) {
      case "grid": return <GridDemo darkMode={darkMode} />;
      case "ai": return <AIDemo darkMode={darkMode} />;
      case "rules": return <RulesDemo darkMode={darkMode} />;
      case "dashboard": return <DashboardDemo darkMode={darkMode} />;
      case "fraud": return <FraudDemo darkMode={darkMode} />;
      default: return null;
    }
  };

  return (
    <section
      id="demo"
      className="py-24"
      style={{
        background: darkMode
          ? "linear-gradient(180deg, #0f172a, #080f1e)"
          : "linear-gradient(180deg, #ffffff, #f8fafc)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ background: "rgba(6,182,212,0.1)", color: "#06b6d4", border: "1px solid rgba(6,182,212,0.2)" }}
          >
            Live Preview
          </span>
          <h2
            className={darkMode ? "text-white" : "text-slate-900"}
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, lineHeight: 1.15, letterSpacing: "-0.03em" }}
          >
            See ReconciQ in action
          </h2>
          <p className={`text-lg mt-4 max-w-2xl mx-auto ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
            Interactive mockups of the core platform views.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden"
          style={{
            border: darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)",
            boxShadow: "0 24px 64px rgba(0,0,0,0.2)",
          }}
        >
          {/* Browser chrome */}
          <div
            className="flex items-center gap-0 px-4 py-3 border-b"
            style={{
              background: darkMode ? "#1e293b" : "#f1f5f9",
              borderColor: darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)",
            }}
          >
            <div className="flex gap-1.5 mr-4">
              <div className="w-3 h-3 rounded-full bg-red-400/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
              <div className="w-3 h-3 rounded-full bg-green-400/70" />
            </div>
            <div className="flex gap-1 overflow-x-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all"
                    style={{
                      background: isActive
                        ? darkMode ? "rgba(255,255,255,0.1)" : "#ffffff"
                        : "transparent",
                      color: isActive ? tab.color : darkMode ? "#64748b" : "#94a3b8",
                      border: isActive
                        ? darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.08)"
                        : "1px solid transparent",
                    }}
                  >
                    <Icon size={12} />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content area */}
          <div
            style={{
              background: darkMode ? "#0f172a" : "#ffffff",
              minHeight: "340px",
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.15 }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
