import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import API from "../../api/axios";
import toast from "react-hot-toast";

const BRAND = "#f97316";

const IconEye = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
);

const IconEyeOff = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
    <line x1="2" y1="2" x2="22" y2="22"/>
  </svg>
);

const STATS = [
  { value: "500K+", label: "Orders Delivered" },
  { value: "12K+",  label: "Active Resellers" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "24/7",  label: "Live Support" },
];

const FEATURES = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
    title: "Instant Delivery",
    desc: "Orders processed in seconds, around the clock.",
    color: "#f97316",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    title: "Cheapest Rates",
    desc: "Industry-low pricing with automatic bulk discounts.",
    color: "#16a34a",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: "Bank-Grade Security",
    desc: "End-to-end encryption. Your data stays private.",
    color: "#4f46e5",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    title: "Global Payments",
    desc: "M-Pesa, MTN MoMo, Cards, Crypto & 20+ more.",
    color: "#d97706",
  },
];

const CLAY_SURFACE = {
  background: "#ffffff",
  boxShadow: "10px 10px 24px rgba(163, 177, 198, 0.25), inset -4px -4px 10px rgba(163, 177, 198, 0.15), inset 4px 4px 10px rgba(255, 255, 255, 0.9)",
};

const CLAY_INSET = {
  background: "#f4f6f9",
  boxShadow: "inset 5px 5px 10px rgba(163, 177, 198, 0.25), inset -5px -5px 10px rgba(255, 255, 255, 0.9)",
};

export default function MainLogin() {
  const { login } = useAuth();
  const navigate  = useNavigate();

  const [email,        setEmail]        = useState("");
  const [password,     setPassword]     = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting,   setSubmitting]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data);
      toast.success("Login successful!");
      if (res.data.isAdmin)           navigate("/admin");
      else if (res.data.isChildPanel) navigate("/child-panel/dashboard");
      else                            navigate("/home");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#eef2f6" }}>

      <div className="hidden lg:flex flex-col justify-between w-[54%] relative overflow-hidden px-14 py-12">
        <div
          className="absolute top-[-80px] left-[-60px] w-[420px] h-[420px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-[-100px] right-[-80px] w-[380px] h-[380px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)" }}
        />

        <div className="relative z-10 flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center font-black text-white text-lg"
            style={{
              background: `linear-gradient(135deg, ${BRAND}, #fb923c)`,
              boxShadow: "6px 6px 14px rgba(249,115,22,0.3), inset -2px -2px 6px rgba(180,60,0,0.25), inset 2px 2px 6px rgba(255,255,255,0.4)",
            }}
          >
            M
          </div>
          <span className="text-slate-800 text-lg font-extrabold tracking-tight">MarinePanel</span>
          <span
            className="ml-1 text-[10px] font-bold px-2.5 py-1 rounded-full"
            style={{ color: BRAND, ...CLAY_SURFACE }}
          >
            PRO
          </span>
        </div>

        <div className="relative z-10 space-y-9">
          <div>
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-6"
              style={CLAY_SURFACE}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: BRAND }} />
              <span className="text-xs font-bold" style={{ color: BRAND }}>
                #1 SMM Panel in Africa & Beyond
              </span>
            </div>

            <h1 className="text-5xl font-black text-slate-900 leading-[1.1] tracking-tight mb-4">
              Scale Your<br />
              <span
                style={{
                  background: `linear-gradient(90deg, ${BRAND}, #ea580c)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Social Media
              </span><br />
              <span className="text-slate-900">Business.</span>
            </h1>
            <p className="text-slate-600 text-base leading-relaxed max-w-md font-medium">
              The fastest, cheapest, and most reliable SMM platform — built for
              resellers, agencies, and panels who demand results.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-lg">
            {FEATURES.map(({ icon, title, desc, color }) => (
              <div
                key={title}
                className="flex flex-col gap-3 p-5 rounded-3xl transition-transform duration-200 hover:-translate-y-0.5 cursor-default"
                style={CLAY_SURFACE}
              >
                <div
                  className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}15`, color }}
                >
                  {icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800 mb-0.5">{title}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            className="inline-flex items-center gap-6 px-7 py-4 rounded-3xl"
            style={CLAY_SURFACE}
          >
            {STATS.map(({ value, label }, i) => (
              <div key={label} className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-xl font-black text-slate-900">{value}</p>
                  <p className="text-[11px] font-semibold text-slate-500 mt-0.5">{label}</p>
                </div>
                {i < STATS.length - 1 && (
                  <div className="w-px h-8 bg-slate-200" />
                )}
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-xs font-medium text-slate-500">
          © {new Date().getFullYear()} MarinePanel · Enterprise SMM Infrastructure
        </p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 relative">
        <div className="flex lg:hidden items-center gap-3 mb-8">
          <div
            className="w-11 h-11 rounded-2xl flex items-center justify-center font-black text-white text-lg"
            style={{
              background: `linear-gradient(135deg, ${BRAND}, #fb923c)`,
              boxShadow: "6px 6px 14px rgba(249,115,22,0.3), inset -2px -2px 6px rgba(180,60,0,0.25), inset 2px 2px 6px rgba(255,255,255,0.4)",
            }}
          >
            M
          </div>
          <span className="text-slate-900 text-lg font-extrabold">MarinePanel</span>
        </div>

        <div
          className="relative w-full max-w-[430px] rounded-[32px] p-8 sm:p-9 z-10"
          style={{
            background: "#ffffff",
            boxShadow: "16px 16px 36px rgba(163, 177, 198, 0.35), -10px -10px 28px rgba(255, 255, 255, 0.95), inset -6px -6px 14px rgba(163, 177, 198, 0.14), inset 6px 6px 14px rgba(255, 255, 255, 0.9)",
          }}
        >
          <div className="mb-8">
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold mb-4"
              style={{ background: "#fff7ed", color: BRAND, boxShadow: "inset 2px 2px 4px rgba(249,115,22,0.15)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: BRAND }} />
              Secure Login
            </div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
              Welcome back
            </h2>
            <p className="text-slate-500 text-sm font-medium">
              Sign in to access your dashboard and services.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-2 uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3.5 rounded-2xl text-sm text-slate-800 placeholder-slate-400 outline-none transition-all font-medium"
                style={CLAY_INSET}
                onFocus={(e) => {
                  e.target.style.boxShadow = `inset 3px 3px 6px rgba(163,177,198,0.2), 0 0 0 3px ${BRAND}30`;
                  e.target.style.background = "#ffffff";
                }}
                onBlur={(e) => {
                  e.target.style.boxShadow = CLAY_INSET.boxShadow;
                  e.target.style.background = CLAY_INSET.background;
                }}
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs font-bold transition-opacity hover:opacity-75"
                  style={{ color: BRAND }}
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3.5 pr-12 rounded-2xl text-sm text-slate-800 placeholder-slate-400 outline-none transition-all font-medium"
                  style={CLAY_INSET}
                  onFocus={(e) => {
                    e.target.style.boxShadow = `inset 3px 3px 6px rgba(163,177,198,0.2), 0 0 0 3px ${BRAND}30`;
                    e.target.style.background = "#ffffff";
                  }}
                  onBlur={(e) => {
                    e.target.style.boxShadow = CLAY_INSET.boxShadow;
                    e.target.style.background = CLAY_INSET.background;
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <IconEyeOff /> : <IconEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="relative w-full py-4 rounded-2xl text-sm font-black text-white transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed mt-2"
              style={{
                background: `linear-gradient(135deg, ${BRAND} 0%, #fb923c 100%)`,
                boxShadow: "0 10px 20px rgba(249, 115, 22, 0.32), inset -3px -3px 8px rgba(180, 60, 0, 0.25), inset 3px 3px 8px rgba(255, 255, 255, 0.45)",
              }}
            >
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                  </svg>
                  Signing in…
                </span>
              ) : (
                "Sign In →"
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-400 font-semibold">or</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <p className="text-center text-sm text-slate-500 font-medium">
            Don't have an account?{" "}
            <Link to="/register" className="font-bold hover:underline" style={{ color: BRAND }}>
              Create one free →
            </Link>
          </p>

          <div className="flex items-center justify-center gap-4 mt-6 pt-6 border-t border-slate-100">
            {[
              { icon: "🔒", label: "SSL Secured" },
              { icon: "⚡", label: "Instant Access" },
              { icon: "🛡️", label: "Privacy First" },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-1.5">
                <span className="text-sm">{icon}</span>
                <span className="text-[11px] text-slate-500 font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-7 text-center">
          <p className="text-xs text-slate-500 mb-3 font-bold uppercase tracking-wider">
            Accepted Payments
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {["M-Pesa", "MTN MoMo", "Airtel Money", "Crypto", "Visa/MC", "PayPal", "Stripe"].map((m) => (
              <span
                key={m}
                className="text-[11px] font-bold px-3.5 py-1.5 rounded-full text-slate-600"
                style={CLAY_SURFACE}
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
