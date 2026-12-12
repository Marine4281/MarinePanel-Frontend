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

const IconShield = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const IconZap = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

const IconLock = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
);

const STATS = [
  { value: "500K+", label: "Orders Delivered" },
  { value: "12K+",  label: "Active Resellers" },
  { value: "99.9%", label: "Uptime" },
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
    title: "Wholesale Rates",
    desc: "Direct provider pricing with automatic bulk discounts.",
    color: "#16a34a",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: "Encrypted & Safe",
    desc: "Protected accounts with zero password access required.",
    color: "#4f46e5",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    title: "Local & Global Payments",
    desc: "M-Pesa, MTN MoMo, Cards, Crypto, and 20+ gateways.",
    color: "#d97706",
  },
];

const LIVE_ORDERS = [
  { service: "Instagram Followers [Real]", qty: "5,000", time: "2s ago", status: "Completed" },
  { service: "TikTok Views [Instant]", qty: "50,000", time: "9s ago", status: "Completed" },
  { service: "YouTube Watch Hours", qty: "1,000", time: "24s ago", status: "In Progress" },
];

const CLAY_CARD = {
  background: "#ffffff",
  boxShadow: "12px 12px 28px rgba(148, 163, 184, 0.22), -8px -8px 20px rgba(255, 255, 255, 1), inset -3px -3px 8px rgba(148, 163, 184, 0.12), inset 3px 3px 8px rgba(255, 255, 255, 0.9)",
  border: "1px solid rgba(226, 232, 240, 0.8)",
};

const CLAY_INSET = {
  background: "#f8fafc",
  boxShadow: "inset 4px 4px 8px rgba(148, 163, 184, 0.22), inset -4px -4px 8px rgba(255, 255, 255, 0.9)",
  border: "1px solid rgba(226, 232, 240, 0.7)",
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
      toast.success("Login successful");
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
    <div className="min-h-screen w-full flex bg-white text-slate-900">
      <div className="w-full max-w-[1440px] mx-auto flex flex-col lg:flex-row min-h-screen">
        
        <div className="hidden lg:flex flex-col justify-between w-[55%] px-14 xl:px-20 py-12 bg-white border-r border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center font-black text-white text-lg"
                style={{
                  background: `linear-gradient(135deg, ${BRAND}, #fb923c)`,
                  boxShadow: "6px 6px 14px rgba(249, 115, 22, 0.28), inset -2px -2px 5px rgba(180, 60, 0, 0.2), inset 2px 2px 5px rgba(255, 255, 255, 0.45)",
                }}
              >
                M
              </div>
              <span className="text-slate-900 text-xl font-extrabold tracking-tight">MarinePanel</span>
              <span
                className="ml-1 text-[11px] font-bold px-3 py-1 rounded-full"
                style={{ color: BRAND, ...CLAY_CARD }}
              >
                PRO
              </span>
            </div>

            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-emerald-700" style={CLAY_CARD}>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              All Systems Operational
            </div>
          </div>

          <div className="space-y-8 my-auto py-8">
            <div className="max-w-xl">
              <div
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
                style={CLAY_CARD}
              >
                <span className="w-2 h-2 rounded-full" style={{ background: BRAND }} />
                <span className="text-xs font-bold" style={{ color: BRAND }}>
                  Direct SMM Reseller Panel
                </span>
              </div>

              <h1 className="text-5xl xl:text-[54px] font-black text-slate-900 leading-[1.08] tracking-tight mb-4">
                Grow Your<br />
                <span style={{ color: BRAND }}>Social Media</span><br />
                Reseller Business.
              </h1>
              <p className="text-slate-600 text-base leading-relaxed font-medium">
                Fast order fulfillment, wholesale API rates, and automated child panels built for resellers and agencies.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 max-w-2xl">
              {FEATURES.map(({ icon, title, desc, color }) => (
                <div
                  key={title}
                  className="flex items-start gap-3.5 p-5 rounded-3xl transition-transform duration-200 hover:-translate-y-0.5"
                  style={CLAY_CARD}
                >
                  <div
                    className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: `${color}14`, color }}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 mb-1">{title}</p>
                    <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="max-w-2xl p-5 rounded-3xl" style={CLAY_CARD}>
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Recent Live Feed
                </span>
                <span className="text-xs font-semibold text-slate-500">API v2 Active</span>
              </div>
              <div className="space-y-2.5">
                {LIVE_ORDERS.map((order, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between px-4 py-2.5 rounded-2xl text-xs"
                    style={CLAY_INSET}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="font-bold text-slate-800">{order.service}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-slate-600">Qty: {order.qty}</span>
                      <span className="text-slate-400">{order.time}</span>
                      <span className="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-emerald-50 text-emerald-700">
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="inline-flex items-center gap-7 px-8 py-4 rounded-3xl" style={CLAY_CARD}>
              {STATS.map(({ value, label }, i) => (
                <div key={label} className="flex items-center gap-7">
                  <div>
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

          <div className="flex items-center justify-between text-xs font-medium text-slate-400">
            <span>© {new Date().getFullYear()} MarinePanel. All rights reserved.</span>
            <div className="flex items-center gap-5">
              <Link to="/services" className="hover:text-slate-700 transition-colors">Services</Link>
              <Link to="/api-docs" className="hover:text-slate-700 transition-colors">API</Link>
              <Link to="/terms" className="hover:text-slate-700 transition-colors">Terms</Link>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 sm:px-10 py-12 bg-white">
          <div className="flex lg:hidden items-center gap-3 mb-8">
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center font-black text-white text-lg"
              style={{
                background: `linear-gradient(135deg, ${BRAND}, #fb923c)`,
                boxShadow: "6px 6px 14px rgba(249, 115, 22, 0.28), inset -2px -2px 5px rgba(180, 60, 0, 0.2), inset 2px 2px 5px rgba(255, 255, 255, 0.45)",
              }}
            >
              M
            </div>
            <span className="text-slate-900 text-xl font-extrabold">MarinePanel</span>
          </div>

          <div
            className="w-full max-w-[460px] rounded-[36px] p-8 sm:p-10"
            style={{
              background: "#ffffff",
              boxShadow: "18px 18px 40px rgba(148, 163, 184, 0.28), -12px -12px 30px rgba(255, 255, 255, 1), inset -5px -5px 12px rgba(148, 163, 184, 0.12), inset 5px 5px 12px rgba(255, 255, 255, 0.95)",
              border: "1px solid rgba(226, 232, 240, 0.9)",
            }}
          >
            <div className="mb-8">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold mb-4"
                style={{ background: "#fff7ed", color: BRAND, border: "1px solid #ffedd5" }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: BRAND }} />
                Account Sign In
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
                Welcome back
              </h2>
              <p className="text-slate-500 text-sm font-medium">
                Enter your credentials to manage your orders and balance.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3.5 rounded-2xl text-sm text-slate-900 placeholder-slate-400 outline-none transition-all font-medium"
                  style={CLAY_INSET}
                  onFocus={(e) => {
                    e.target.style.boxShadow = `inset 2px 2px 5px rgba(148,163,184,0.18), 0 0 0 3px ${BRAND}28`;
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
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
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
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full px-4 py-3.5 pr-12 rounded-2xl text-sm text-slate-900 placeholder-slate-400 outline-none transition-all font-medium"
                    style={CLAY_INSET}
                    onFocus={(e) => {
                      e.target.style.boxShadow = `inset 2px 2px 5px rgba(148,163,184,0.18), 0 0 0 3px ${BRAND}28`;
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
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 transition-colors"
                  >
                    {showPassword ? <IconEyeOff /> : <IconEye />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-4 rounded-2xl text-sm font-black text-white transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed mt-2"
                style={{
                  background: `linear-gradient(135deg, ${BRAND} 0%, #fb923c 100%)`,
                  boxShadow: "0 10px 22px rgba(249, 115, 22, 0.3), inset -3px -3px 8px rgba(180, 60, 0, 0.22), inset 3px 3px 8px rgba(255, 255, 255, 0.45)",
                }}
              >
                {submitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Signing in...
                  </span>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-slate-200" />
              <span className="text-xs text-slate-400 font-semibold">OR</span>
              <div className="flex-1 h-px bg-slate-200" />
            </div>

            <p className="text-center text-sm text-slate-600 font-medium">
              New to MarinePanel?{" "}
              <Link to="/register" className="font-bold hover:underline" style={{ color: BRAND }}>
                Create an account
              </Link>
            </p>

            <div className="flex items-center justify-center gap-5 mt-7 pt-6 border-t border-slate-100 text-slate-500">
              <div className="flex items-center gap-1.5">
                <IconLock />
                <span className="text-[11px] font-semibold">SSL Encrypted</span>
              </div>
              <div className="flex items-center gap-1.5">
                <IconZap />
                <span className="text-[11px] font-semibold">Instant Setup</span>
              </div>
              <div className="flex items-center gap-1.5">
                <IconShield />
                <span className="text-[11px] font-semibold">Account Safe</span>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center max-w-[460px]">
            <p className="text-xs text-slate-400 mb-3 font-bold uppercase tracking-wider">
              Supported Payment Methods
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {["M-Pesa", "MTN MoMo", "Airtel Money", "Crypto", "Visa / Mastercard", "PayPal", "Stripe"].map((m) => (
                <span
                  key={m}
                  className="text-[11px] font-bold px-3.5 py-1.5 rounded-full text-slate-600"
                  style={CLAY_CARD}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
