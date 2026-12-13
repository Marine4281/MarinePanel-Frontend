// White clay spinner. <Loader /> = full screen, <Loader fullScreen={false} /> = inline.
export function ButtonSpinner() {
  return (
    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.4)" strokeWidth="3" />
      <path d="M12 3a9 9 0 0 1 9 9" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function Loader({ label = "Loading...", fullScreen = true }) {
  return (
    <div
      className={`clay-page font-hand flex flex-col items-center justify-center gap-5 ${
        fullScreen ? "min-h-screen" : "py-16"
      }`}
    >
      <div
        className="relative w-20 h-20 rounded-full bg-white"
        style={{
          boxShadow:
            "10px 10px 22px rgba(163,177,198,0.4), -8px -8px 18px #fff, inset 3px 3px 6px #fff",
        }}
      >
        <div
          className="absolute inset-3 rounded-full"
          style={{
            background: "#f3f5f9",
            boxShadow:
              "inset 4px 4px 8px rgba(163,177,198,0.4), inset -4px -4px 8px #fff",
          }}
        />
        <svg className="absolute inset-0 animate-spin" viewBox="0 0 80 80" fill="none">
          <circle
            cx="40" cy="40" r="29"
            stroke="#f97316" strokeWidth="7" strokeLinecap="round"
            strokeDasharray="45 200"
          />
        </svg>
      </div>
      <p className="text-xl text-slate-500">{label}</p>
    </div>
  );
}
