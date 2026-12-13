// src/pages/login/MainLogin.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import API from "../../api/axios";
import toast from "react-hot-toast";
import { ButtonSpinner } from "../../components/Loader";

const BRAND = "#f97316";

const IconEye = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const IconEyeOff = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
    <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
    <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
    <line x1="2" y1="2" x2="22" y2="22" />
  </svg>
);

// hand-drawn underline
const Squiggle = () => (
  <svg viewBox="0 0 220 14" className="w-40 h-3 mx-auto -mt-1" fill="none">
    <path d="M3 9c20-8 38 6 58-1s36-6 56 0 38 5 58-2 28-2 42 1"
      stroke={BRAND} strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export default function MainLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data);
      toast.success("Login successful!");
      if (res.data.isAdmin) navigate("/admin");
      else if (res.data.isChildPanel) navigate("/child-panel/dashboard");
      else navigate("/home");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="clay-page font-hand min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Brand */}
      <div className="flex items-center gap-3 mb-8">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-white text-2xl font-script font-bold"
          style={{
            background: BRAND,
            transform: "rotate(-6deg)",
            boxShadow:
              "6px 6px 14px rgba(249,115,22,0.35), -4px -4px 10px #fff, inset 2px 2px 5px rgba(255,255,255,0.45), inset -3px -3px 6px rgba(194,65,12,0.35)",
          }}
        >
          M
        </div>
        <span className="font-script text-3xl font-bold text-slate-700">MarinePanel</span>
      </div>

      {/* Card */}
      <div className="clay-card w-full max-w-[420px] p-8 sm:p-10">
        <div className="text-center mb-8">
          <h2 className="font-script text-5xl font-bold text-slate-700 mb-1">Welcome back</h2>
          <Squiggle />
          <p className="text-slate-500 text-lg mt-3">Sign in to pick up where you left off.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-lg text-slate-600 mb-1.5 ml-1">Email</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="clay-input w-full px-5 py-3.5 text-lg"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5 mx-1">
              <label className="text-lg text-slate-600">Password</label>
              <Link to="/forgot-password" className="text-base hover:underline" style={{ color: BRAND }}>
                Forgot it?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="clay-input w-full px-5 py-3.5 pr-12 text-lg"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <IconEyeOff /> : <IconEye />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="clay-btn w-full py-3.5 text-xl font-bold disabled:opacity-60 disabled:cursor-not-allowed mt-2"
          >
            {submitting ? (
              <span className="flex items-center justify-center gap-2">
                <ButtonSpinner /> Signing in...
              </span>
            ) : (
              "Sign in"
            )}
          </button>
        </form>

        <p className="text-center text-lg text-slate-500 mt-7">
          New here?{" "}
          <Link to="/register" className="font-bold hover:underline" style={{ color: BRAND }}>
            Make an account
          </Link>
        </p>
      </div>

      {/* Payments */}
      <div className="mt-8 text-center max-w-[420px]">
        <p className="text-base text-slate-400 mb-3">We take</p>
        <div className="flex flex-wrap justify-center gap-2.5">
          {["M-Pesa", "MTN MoMo", "Airtel Money", "Crypto", "Visa/MC", "PayPal", "Stripe"].map((m) => (
            <span key={m} className="clay-chip text-base px-3.5 py-1">{m}</span>
          ))}
        </div>
      </div>

      <p className="mt-8 text-base text-slate-400">
        © {new Date().getFullYear()} MarinePanel
      </p>
    </div>
  );
}
