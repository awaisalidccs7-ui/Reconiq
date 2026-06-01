import { useState } from "react";
import { useOutletContext } from "react-router";
import { motion } from "motion/react";
import { Calendar, Clock, Video, CheckCircle, User, Mail, Building2, Users, ArrowRight } from "lucide-react";
import { CTAFooter } from "../components/CTAFooter";

type OutletContext = { darkMode: boolean };

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "2:00 PM", "2:30 PM", "3:00 PM",
  "3:30 PM", "4:00 PM",
];

const demoTypes = [
  {
    id: "general",
    title: "General Overview",
    desc: "30-min walkthrough of core reconciliation features",
    duration: "30 min",
    icon: Video,
  },
  {
    id: "technical",
    title: "Technical Deep-Dive",
    desc: "DuckDB-WASM architecture, AI engine, fraud detection",
    duration: "60 min",
    icon: Building2,
  },
  {
    id: "enterprise",
    title: "Enterprise Evaluation",
    desc: "Security review, compliance, on-premise deployment",
    duration: "60 min",
    icon: Users,
  },
];

function getDays() {
  const days = [];
  const now = new Date(2024, 0, 15);
  for (let i = 1; i <= 14; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(d);
  }
  return days.slice(0, 10);
}

const days = getDays();
const dayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function Demo() {
  const { darkMode } = useOutletContext<OutletContext>();
  const [step, setStep] = useState(1);
  const [demoType, setDemoType] = useState("general");
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", company: "", role: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    background: darkMode ? "rgba(255,255,255,0.05)" : "#f8fafc",
    border: darkMode ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(0,0,0,0.1)",
    color: darkMode ? "#e2e8f0" : "#1e293b",
    borderRadius: "10px",
    padding: "10px 14px",
    fontSize: "14px",
    outline: "none",
    width: "100%",
  };

  return (
    <>
      <section
        className="pt-32 pb-24"
        style={{ background: darkMode ? "#0f172a" : "#ffffff", fontFamily: "'Inter', sans-serif" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-widest"
              style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#f59e0b" }}
            >
              <Calendar size={12} />
              Book a Demo
            </div>
            <h1
              className={darkMode ? "text-white" : "text-slate-900"}
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em" }}
            >
              See ReconciQ with your{" "}
              <span style={{ color: "#f59e0b" }}>own data</span>
            </h1>
            <p className={`text-lg mt-4 max-w-xl mx-auto ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
              A 30 or 60-minute session with our team. We'll walk through your specific use case,
              run a live reconciliation on sample data, and answer every technical question.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="rounded-2xl p-12 text-center"
              style={{
                background: darkMode ? "rgba(16,185,129,0.08)" : "rgba(16,185,129,0.05)",
                border: "1px solid rgba(16,185,129,0.3)",
              }}
            >
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(16,185,129,0.2)" }}>
                <CheckCircle size={32} color="#10b981" />
              </div>
              <h2
                className={`mb-3 ${darkMode ? "text-white" : "text-slate-900"}`}
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "1.75rem" }}
              >
                You're booked!
              </h2>
              <p className={`text-base mb-2 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                Demo confirmed for{" "}
                <strong>
                  {selectedDay !== null ? `${dayLabels[days[selectedDay].getDay() - 1]}, ${monthNames[days[selectedDay].getMonth()]} ${days[selectedDay].getDate()}` : ""}
                  {" "}at {selectedTime}
                </strong>
              </p>
              <p className={`text-sm ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                A calendar invite and Zoom link will be sent to {form.email} within 5 minutes.
              </p>
              <div className="mt-8 flex items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2" style={{ color: darkMode ? "#64748b" : "#94a3b8" }}>
                  <Video size={14} />
                  Zoom call
                </div>
                <div className="flex items-center gap-2" style={{ color: darkMode ? "#64748b" : "#94a3b8" }}>
                  <Clock size={14} />
                  {demoTypes.find(d => d.id === demoType)?.duration}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left sidebar — what to expect */}
              <div className="lg:col-span-1 space-y-5">
                <div
                  className="rounded-2xl p-5"
                  style={{
                    background: darkMode ? "rgba(255,255,255,0.03)" : "#f8fafc",
                    border: darkMode ? "1px solid rgba(255,255,255,0.08)" : "1px solid rgba(0,0,0,0.07)",
                  }}
                >
                  <h3
                    className={`mb-4 ${darkMode ? "text-white" : "text-slate-900"}`}
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: "0.95rem" }}
                  >
                    What to expect
                  </h3>
                  {[
                    { icon: Video, label: "Zoom video call", sub: "No download required" },
                    { icon: Clock, label: "30 or 60 minutes", sub: "Your choice" },
                    { icon: User, label: "Product engineer + AE", sub: "Not just a sales call" },
                    { icon: CheckCircle, label: "Live demo with data", sub: "Bring your own CSV" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-start gap-3 mb-3">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "rgba(6,182,212,0.12)" }}>
                          <Icon size={13} color="#06b6d4" />
                        </div>
                        <div>
                          <p className={`text-xs font-semibold ${darkMode ? "text-slate-200" : "text-slate-800"}`}>{item.label}</p>
                          <p className={`text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>{item.sub}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  className="rounded-2xl p-5"
                  style={{
                    background: darkMode ? "rgba(245,158,11,0.06)" : "rgba(245,158,11,0.05)",
                    border: "1px solid rgba(245,158,11,0.25)",
                  }}
                >
                  <p className="text-xs font-bold text-amber-500 mb-2">No pressure, ever</p>
                  <p className={`text-xs leading-relaxed ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                    Our demos are run by engineers, not salespeople. If ReconciQ isn't the right fit, we'll tell you.
                  </p>
                </div>
              </div>

              {/* Right — booking form */}
              <div className="lg:col-span-2">
                {/* Step indicator */}
                <div className="flex items-center gap-2 mb-6">
                  {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center gap-2">
                      <div
                        className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                        style={{
                          background: step >= s ? "#06b6d4" : darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.06)",
                          color: step >= s ? "white" : darkMode ? "#475569" : "#94a3b8",
                        }}
                      >
                        {s}
                      </div>
                      {s < 3 && (
                        <div
                          className="w-8 h-px"
                          style={{ background: step > s ? "#06b6d4" : darkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)" }}
                        />
                      )}
                    </div>
                  ))}
                  <span className={`ml-2 text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                    {step === 1 ? "Choose demo type" : step === 2 ? "Pick a time" : "Your details"}
                  </span>
                </div>

                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Step 1: Demo type */}
                  {step === 1 && (
                    <div className="space-y-3">
                      {demoTypes.map((dt) => {
                        const Icon = dt.icon;
                        const isSelected = demoType === dt.id;
                        return (
                          <button
                            key={dt.id}
                            onClick={() => setDemoType(dt.id)}
                            className="w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all"
                            style={{
                              background: isSelected
                                ? darkMode ? "rgba(6,182,212,0.1)" : "rgba(6,182,212,0.07)"
                                : darkMode ? "rgba(255,255,255,0.03)" : "#f8fafc",
                              border: isSelected
                                ? "1px solid rgba(6,182,212,0.5)"
                                : darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.07)",
                            }}
                          >
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                              style={{ background: isSelected ? "rgba(6,182,212,0.2)" : darkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)" }}
                            >
                              <Icon size={18} color={isSelected ? "#06b6d4" : darkMode ? "#64748b" : "#94a3b8"} />
                            </div>
                            <div className="flex-1">
                              <p className={`text-sm font-semibold ${darkMode ? "text-white" : "text-slate-900"}`}>{dt.title}</p>
                              <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{dt.desc}</p>
                            </div>
                            <span
                              className="text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0"
                              style={{ background: "rgba(6,182,212,0.12)", color: "#06b6d4" }}
                            >
                              {dt.duration}
                            </span>
                          </button>
                        );
                      })}
                      <button
                        onClick={() => setStep(2)}
                        className="w-full mt-4 py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90"
                        style={{ background: "linear-gradient(135deg, #06b6d4, #0891b2)" }}
                      >
                        Continue
                        <ArrowRight size={14} />
                      </button>
                    </div>
                  )}

                  {/* Step 2: Date & time */}
                  {step === 2 && (
                    <div>
                      <p className={`text-sm font-semibold mb-3 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                        Select a date
                      </p>
                      <div className="grid grid-cols-5 gap-2 mb-6">
                        {days.map((d, i) => {
                          const isSelected = selectedDay === i;
                          return (
                            <button
                              key={i}
                              onClick={() => setSelectedDay(i)}
                              className="flex flex-col items-center p-2.5 rounded-xl transition-all"
                              style={{
                                background: isSelected
                                  ? "rgba(6,182,212,0.15)"
                                  : darkMode ? "rgba(255,255,255,0.03)" : "#f8fafc",
                                border: isSelected
                                  ? "1px solid rgba(6,182,212,0.5)"
                                  : darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.07)",
                              }}
                            >
                              <span className={`text-xs ${darkMode ? "text-slate-500" : "text-slate-400"}`}>
                                {dayLabels[d.getDay() - 1]}
                              </span>
                              <span
                                className="text-sm font-bold mt-0.5"
                                style={{ color: isSelected ? "#06b6d4" : darkMode ? "#e2e8f0" : "#1e293b" }}
                              >
                                {d.getDate()}
                              </span>
                              <span className={`text-xs ${darkMode ? "text-slate-600" : "text-slate-300"}`}>
                                {monthNames[d.getMonth()]}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <p className={`text-sm font-semibold mb-3 ${darkMode ? "text-slate-300" : "text-slate-700"}`}>
                        Select a time <span style={{ color: darkMode ? "#475569" : "#94a3b8" }}>(GMT-8 PST)</span>
                      </p>
                      <div className="grid grid-cols-5 gap-2 mb-6">
                        {timeSlots.map((t) => {
                          const isSelected = selectedTime === t;
                          return (
                            <button
                              key={t}
                              onClick={() => setSelectedTime(t)}
                              className="py-2 px-1 rounded-lg text-xs font-medium transition-all"
                              style={{
                                background: isSelected
                                  ? "rgba(6,182,212,0.15)"
                                  : darkMode ? "rgba(255,255,255,0.03)" : "#f8fafc",
                                border: isSelected
                                  ? "1px solid rgba(6,182,212,0.5)"
                                  : darkMode ? "1px solid rgba(255,255,255,0.07)" : "1px solid rgba(0,0,0,0.07)",
                                color: isSelected ? "#06b6d4" : darkMode ? "#94a3b8" : "#64748b",
                              }}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex gap-3">
                        <button
                          onClick={() => setStep(1)}
                          className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${darkMode ? "text-slate-300" : "text-slate-600"}`}
                          style={{ background: darkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)" }}
                        >
                          Back
                        </button>
                        <button
                          onClick={() => selectedDay !== null && selectedTime && setStep(3)}
                          className="flex-1 py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-40"
                          style={{ background: "linear-gradient(135deg, #06b6d4, #0891b2)" }}
                          disabled={selectedDay === null || !selectedTime}
                        >
                          Continue
                          <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Contact details */}
                  {step === 3 && (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                            <User size={11} className="inline mr-1" />Full name *
                          </label>
                          <input
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            placeholder="Jane Smith"
                            style={inputStyle}
                          />
                        </div>
                        <div>
                          <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                            <Mail size={11} className="inline mr-1" />Work email *
                          </label>
                          <input
                            required
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            placeholder="jane@company.com"
                            style={inputStyle}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                            <Building2 size={11} className="inline mr-1" />Company *
                          </label>
                          <input
                            required
                            value={form.company}
                            onChange={(e) => setForm({ ...form, company: e.target.value })}
                            placeholder="Acme Corp"
                            style={inputStyle}
                          />
                        </div>
                        <div>
                          <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                            <Users size={11} className="inline mr-1" />Role
                          </label>
                          <input
                            value={form.role}
                            onChange={(e) => setForm({ ...form, role: e.target.value })}
                            placeholder="CFO, Controller..."
                            style={inputStyle}
                          />
                        </div>
                      </div>
                      <div>
                        <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? "text-slate-400" : "text-slate-600"}`}>
                          Anything you'd like us to prepare?
                        </label>
                        <textarea
                          rows={3}
                          value={form.notes}
                          onChange={(e) => setForm({ ...form, notes: e.target.value })}
                          placeholder="Current reconciliation stack, dataset size, specific pain points..."
                          style={{ ...inputStyle, resize: "none" }}
                        />
                      </div>

                      {/* Booking summary */}
                      <div
                        className="rounded-xl p-4 text-sm"
                        style={{
                          background: darkMode ? "rgba(6,182,212,0.06)" : "rgba(6,182,212,0.04)",
                          border: "1px solid rgba(6,182,212,0.2)",
                        }}
                      >
                        <p className={`text-xs font-semibold mb-2 ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
                          Booking summary
                        </p>
                        <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs" style={{ color: "#06b6d4" }}>
                          <span>{demoTypes.find(d => d.id === demoType)?.title}</span>
                          {selectedDay !== null && (
                            <span>
                              {dayLabels[days[selectedDay].getDay() - 1]}, {monthNames[days[selectedDay].getMonth()]} {days[selectedDay].getDate()}
                            </span>
                          )}
                          {selectedTime && <span>{selectedTime} PST</span>}
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${darkMode ? "text-slate-300" : "text-slate-600"}`}
                          style={{ background: darkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)" }}
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-3 rounded-xl text-sm font-bold text-white flex items-center justify-center gap-2 hover:opacity-90 transition-all"
                          style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)", boxShadow: "0 4px 20px rgba(245,158,11,0.3)" }}
                        >
                          Confirm Booking
                          <CheckCircle size={14} />
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </section>
      <CTAFooter darkMode={darkMode} />
    </>
  );
}
