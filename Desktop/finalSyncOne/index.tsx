import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";

// --- ICONS (SVG) ---
const Icons = {
  Logo: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12 2L2 7L12 12L22 7L12 2Z"
        stroke="#FFD84D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 17L12 22L22 17"
        stroke="#FFD84D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 12L12 17L22 12"
        stroke="#FFD84D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  Inventory: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FFD84D"
      strokeWidth="2"
    >
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
      <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
      <line x1="12" y1="22.08" x2="12" y2="12"></line>
    </svg>
  ),
  Users: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FFD84D"
      strokeWidth="2"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
      <circle cx="9" cy="7" r="4"></circle>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    </svg>
  ),
  Chart: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FFD84D"
      strokeWidth="2"
    >
      <line x1="18" y1="20" x2="18" y2="10"></line>
      <line x1="12" y1="20" x2="12" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="14"></line>
    </svg>
  ),
  Shield: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FFD84D"
      strokeWidth="2"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
    </svg>
  ),
  Globe: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FFD84D"
      strokeWidth="2"
    >
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="2" y1="12" x2="22" y2="12"></line>
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
    </svg>
  ),
  Server: () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#FFD84D"
      strokeWidth="2"
    >
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
      <line x1="6" y1="6" x2="6.01" y2="6"></line>
      <line x1="6" y1="18" x2="6.01" y2="18"></line>
    </svg>
  ),
  ArrowRight: () => (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  ),
  Alert: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#EF4444"
      strokeWidth="2"
    >
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
      <line x1="12" y1="9" x2="12" y2="13"></line>
      <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
  ),
  Lock: () => (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#A8A8A8"
      strokeWidth="2"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
  ),
  Check: () => (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#10B981"
      strokeWidth="3"
    >
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
};

// --- TYPES ---
type Industry = "Retail" | "Healthcare" | "SaaS";
type View = "landing" | "auth" | "onboarding" | "dashboard";
type Role = "CEO / Founder" | "Manager" | "Associate";

interface UserState {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  industry: Industry | null;
  challenge: string | null;
  role: Role | null;
}

// --- UTILS ---
const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

const useLiveValue = (start: number, variation: number, interval = 3000) => {
  const [value, setValue] = useState(start);
  useEffect(() => {
    const timer = setInterval(() => {
      const change = (Math.random() - 0.5) * variation;
      setValue((v) => Math.max(0, Math.floor(v + change)));
    }, interval);
    return () => clearInterval(timer);
  }, [start, variation, interval]);
  return value;
};

// --- COMPONENTS ---

const Navbar = ({ onViewChange }: { onViewChange: (v: View) => void }) => (
  <nav className="fixed top-0 w-full z-50 border-b border-[#ffffff10] bg-gradient-to-b from-black to-transparent backdrop-blur-sm">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <div
        className="flex items-center gap-2 cursor-pointer"
        onClick={() => onViewChange("landing")}
      >
        <img
          src="/logo.png"
          alt="SyncOne Logo"
          className="h-6 w-auto"
        />
        <span className="font-bold text-lg tracking-wide">
          <span className="!text-white">Sync</span>
          <span className="!text-[#FFD84D]">One</span>
        </span>
      </div>
      <div className="flex items-center gap-8">
        <a
          href="#"
          className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
        >
          Features
        </a>
        <a
          href="#"
          className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
        >
          Solutions
        </a>
        <button
          onClick={() => onViewChange("auth")}
          className="text-sm font-medium text-white hover:text-[#FFD84D] transition-colors"
        >
          Login
        </button>
        <button
          onClick={() => onViewChange("auth")}
          className="px-5 py-2 rounded-full border border-[#FFD84D] text-[#FFD84D] text-sm font-medium hover:bg-[#FFD84D] hover:text-black transition-all"
        >
          Sign Up
        </button>
      </div>
    </div>
  </nav>
);

const FlipCard = ({
  icon: Icon,
  title,
  descMap,
  industry,
}: {
  icon: any;
  title: string;
  descMap: Record<string, string>;
  industry?: Industry | null;
}) => {
  const description =
    industry && descMap[industry] ? descMap[industry] : descMap["default"];

  return (
    <div className="group h-64 w-full perspective-1000 cursor-pointer">
      <div className="relative w-full h-full transition-all duration-700 preserve-3d group-hover:rotate-y-180">
        {/* Front */}
        <div className="absolute w-full h-full bg-[#141414] border border-[#2A2A2A] rounded-xl p-6 flex flex-col items-center justify-center gap-4 backface-hidden shadow-lg hover:shadow-[#ffd84d15] transition-shadow">
          <div className="p-4 bg-[#0B0B0B] rounded-full border border-[#2A2A2A]">
            <Icon />
          </div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>

        {/* Back */}
        <div className="absolute w-full h-full bg-[#141414] border border-[#FFD84D] rounded-xl p-6 flex items-center justify-center backface-hidden rotate-y-180 shadow-[0_0_15px_rgba(255,216,77,0.1)]">
          <p className="text-gray-300 text-center leading-relaxed text-sm">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

const LandingPage = ({ onViewChange }: { onViewChange: (v: View) => void }) => {
  return (
    <div className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center mb-24 animate-float">
        <h1 className="text-6xl font-bold leading-tight mb-6">
          One Platform.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#888]">
            Configured For Your Business.
          </span>
        </h1>
        <p className="text-xl text-[#A8A8A8] mb-10 max-w-2xl mx-auto">
          SyncOne adapts to your industry, role, and challenges — in real time.
        </p>
        <button
          onClick={() => onViewChange("auth")}
          className="px-8 py-4 bg-[#FFD84D] text-black font-bold rounded-full hover:bg-[#ffe175] transition-all shadow-[0_0_20px_rgba(255,216,77,0.3)] flex items-center gap-2 mx-auto"
        >
          Configure My SyncOne <Icons.ArrowRight />
        </button>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
        <FlipCard
          icon={Icons.Inventory}
          title="Inventory & Assets"
          descMap={{
            Retail:
              "Real-time SKU tracking across all warehouses with automated replenishment alerts.",
            Healthcare:
              "Track medical supplies, oxygen cylinders, and pharmaceutical expiry dates.",
            SaaS: "Monitor server clusters, software licenses, and cloud resource allocation.",
            default:
              "Unified tracking for physical and digital assets across your entire organization.",
          }}
        />
        <FlipCard
          icon={Icons.Users}
          title="Workforce"
          descMap={{
            Retail:
              "Track floor staff efficiency, sales commissions, and shift scheduling.",
            Healthcare:
              "Manage doctor rotations, nurse shifts, and emergency response teams.",
            SaaS: "Analyze engineering velocity, deployment cycles, and dev-ops performance.",
            default:
              "Optimize team performance with role-based metrics and real-time scheduling.",
          }}
        />
        <FlipCard
          icon={Icons.Shield}
          title="Compliance"
          descMap={{
            Retail:
              "Automated GST filing logs and shrinkage detection reports.",
            Healthcare:
              "HIPAA & NABH compliant patient data handling and audit trails.",
            SaaS: "SOC2 automated evidence collection and security posture monitoring.",
            default:
              "Stay audit-ready with automated logging and regulatory reporting.",
          }}
        />
      </div>

      <div className="text-center border-t border-[#2A2A2A] pt-20">
        <p className="text-[#A8A8A8] text-sm uppercase tracking-widest mb-8">
          Trusted by industry leaders in India
        </p>
        <div className="flex justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="text-2xl font-bold font-serif text-white">NEXUS</div>
          <div className="text-2xl font-bold text-white">APOLLO</div>
          <div className="text-2xl font-bold font-mono text-white">ZOHO</div>
          <div className="text-2xl font-bold italic text-white">Myntra</div>
        </div>
      </div>
    </div>
  );
};

// --- AUTH & ONBOARDING ---

const AuthPage = ({ onComplete }: { onComplete: () => void }) => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="w-full max-w-md bg-[#141414] border border-[#2A2A2A] rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Icons.Logo />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Welcome Back</h2>
          <p className="text-[#A8A8A8] text-sm">
            Login to access your workspace
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#A8A8A8] mb-1">
              Email
            </label>
            <input
              type="email"
              value="rahul@syncone.in"
              readOnly
              className="w-full bg-[#0B0B0B] border border-[#2A2A2A] rounded-lg px-4 py-3 text-white focus:border-[#FFD84D] outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#A8A8A8] mb-1">
              Password
            </label>
            <input
              type="password"
              value="SyncOne@2026"
              readOnly
              className="w-full bg-[#0B0B0B] border border-[#2A2A2A] rounded-lg px-4 py-3 text-white focus:border-[#FFD84D] outline-none"
            />
          </div>

          <button
            onClick={onComplete}
            className="w-full bg-[#FFD84D] text-black font-bold py-3 rounded-lg hover:bg-[#ffe175] transition-colors mt-4"
          >
            Login
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#2A2A2A]"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2 bg-[#141414] text-[#A8A8A8]">
                Or continue with
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 bg-[#0B0B0B] border border-[#2A2A2A] py-2.5 rounded-lg text-sm text-white hover:bg-[#1A1A1A]">
              <span>G</span> Google
            </button>
            <button className="flex items-center justify-center gap-2 bg-[#0B0B0B] border border-[#2A2A2A] py-2.5 rounded-lg text-sm text-white hover:bg-[#1A1A1A]">
              <span>📱</span> Phone
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const OnboardingFlow = ({
  onComplete,
}: {
  onComplete: (data: UserState) => void;
}) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<UserState>({
    name: "Rahul",
    email: "rahul@syncone.in",
    phone: "+91 98765 43210",
    businessName: "Nexus Retail Ltd.",
    industry: null,
    challenge: null,
    role: null,
  });

  const nextStep = () => setStep((s) => s + 1);

  const Step1 = () => (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold">About You</h2>
      <p className="text-[#A8A8A8]">
        Fill your details so that we can personalise our website for you.
      </p>
      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          value={data.name}
          readOnly
          className="col-span-2 bg-[#0B0B0B] border border-[#2A2A2A] p-3 rounded text-white"
        />
        <input
          type="text"
          value="35"
          readOnly
          className="bg-[#0B0B0B] border border-[#2A2A2A] p-3 rounded text-white text-center"
        />
        <input
          type="text"
          value="India"
          readOnly
          className="bg-[#0B0B0B] border border-[#2A2A2A] p-3 rounded text-[#A8A8A8] text-center"
        />
        <input
          type="text"
          value={data.businessName}
          readOnly
          className="col-span-2 bg-[#0B0B0B] border border-[#2A2A2A] p-3 rounded text-white"
        />
      </div>
      <button
        onClick={nextStep}
        className="w-full bg-[#FFD84D] text-black font-bold py-3 rounded-full mt-4"
      >
        Next Step →
      </button>
    </div>
  );

  const Step2 = () => (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold">Select Industry</h2>
      <div className="grid grid-cols-1 gap-4">
        {(["Retail", "Healthcare", "SaaS"] as Industry[]).map((ind) => (
          <button
            key={ind}
            onClick={() => {
              setData({ ...data, industry: ind });
              nextStep();
            }}
            className="p-4 bg-[#0B0B0B] border border-[#2A2A2A] hover:border-[#FFD84D] rounded-xl text-left transition-all flex items-center justify-between group"
          >
            <span className="font-medium text-lg">
              {ind === "SaaS" ? "SaaS / IT" : ind}
            </span>
            <span className="opacity-0 group-hover:opacity-100 text-[#FFD84D]">
              Select →
            </span>
          </button>
        ))}
      </div>
    </div>
  );

  const Step3 = () => (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold">Biggest Challenge</h2>
      <div className="grid grid-cols-1 gap-3">
        {[
          "Inventory & Stock Chaos",
          "Workforce Mismatch",
          "Compliance & Audits",
          "System Fragmentation",
        ].map((chal) => (
          <button
            key={chal}
            onClick={() => {
              setData({ ...data, challenge: chal });
              nextStep();
            }}
            className="p-3 bg-[#0B0B0B] border border-[#2A2A2A] hover:border-[#FFD84D] rounded-lg text-left text-sm transition-all"
          >
            {chal}
          </button>
        ))}
      </div>
    </div>
  );

  const Step4 = () => (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold">Your Role</h2>
      <div className="grid grid-cols-1 gap-3">
        <button
          onClick={() => {
            const finalData = { ...data, role: "CEO / Founder" as Role };
            setData(finalData);
            onComplete(finalData);
          }}
          className="p-4 bg-[#FFD84D] text-black border border-[#FFD84D] rounded-lg text-left font-bold shadow-[0_0_15px_rgba(255,216,77,0.4)]"
        >
          CEO / Founder
        </button>
        <button className="p-4 bg-[#0B0B0B] border border-[#2A2A2A] rounded-lg text-left text-[#555] cursor-not-allowed pointer-events-none">
          IT / Security Lead
        </button>

        <button className="p-4 bg-[#0B0B0B] border border-[#2A2A2A] rounded-lg text-left text-[#555] cursor-not-allowed pointer-events-none">
          CFO
        </button>

        <button className="p-4 bg-[#0B0B0B] border border-[#2A2A2A] rounded-lg text-left text-[#555] cursor-not-allowed pointer-events-none">
          Employee / Team Lead
        </button>
        <button className="p-4 bg-[#0B0B0B] border border-[#2A2A2A] rounded-lg text-left text-[#555] cursor-not-allowed">
          Operations Manager
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="w-full max-w-lg bg-[#141414] border border-[#2A2A2A] rounded-2xl p-10 shadow-2xl relative overflow-hidden">
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full ${i <= step ? "bg-[#FFD84D]" : "bg-[#2A2A2A]"}`}
            ></div>
          ))}
        </div>
        {step === 1 && <Step1 />}
        {step === 2 && <Step2 />}
        {step === 3 && <Step3 />}
        {step === 4 && <Step4 />}
      </div>
    </div>
  );
};

// --- DASHBOARD WIDGETS ---

const KPI = ({
  label,
  value,
  trend,
  positive,
}: {
  label: string;
  value: string;
  trend?: string;
  positive?: boolean;
}) => (
  <div className="bg-[#141414] border border-[#2A2A2A] p-5 rounded-xl flex flex-col justify-between h-32 hover:border-[#ffffff20] transition-colors">
    <span className="text-[#A8A8A8] text-xs font-medium uppercase tracking-wider">
      {label}
    </span>
    <div className="flex items-end justify-between">
      <span className="text-2xl font-bold text-white">{value}</span>
      {trend && (
        <span
          className={`text-xs font-bold px-2 py-1 rounded ${positive ? "bg-[#10B98120] text-[#10B981]" : "bg-[#EF444420] text-[#EF4444]"}`}
        >
          {trend}
        </span>
      )}
    </div>
  </div>
);

const RetailDashboard = () => {
  const stockJacket = useLiveValue(45, 5);
  const stockShoes = useLiveValue(12, 2);
  const revenue = useLiveValue(1240000, 5000);

  return (
    <div className="grid grid-cols-3 gap-6 animate-fade-in-up">
      {/* Inventory */}
      <div className="col-span-2 bg-[#141414] border border-[#2A2A2A] rounded-xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold flex items-center gap-2">
            <Icons.Inventory /> Real-Time Inventory
          </h3>
          <span className="text-xs text-[#FFD84D] animate-pulse">
            ● Live Sync
          </span>
        </div>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Leather Jackets (SKU-992)</span>
              <span className="text-[#A8A8A8]">Delhi Warehouse</span>
            </div>
            <div className="h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
              <div
                style={{ width: `${stockJacket}%` }}
                className="h-full bg-[#10B981] transition-all duration-1000"
              ></div>
            </div>
            <div className="flex justify-between mt-1 text-xs text-[#A8A8A8]">
              <span>{stockJacket} Units</span>
              <span>Optimal</span>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span>Running Shoes (SKU-104)</span>
              <span className="text-[#A8A8A8]">Mumbai Warehouse</span>
            </div>
            <div className="h-2 bg-[#2A2A2A] rounded-full overflow-hidden">
              <div
                style={{ width: `${stockShoes * 2}%` }}
                className="h-full bg-gradient-to-r from-[#EF4444] to-[#F59E0B] transition-all duration-1000"
              ></div>
            </div>
            <div className="flex justify-between mt-1 text-xs text-[#EF4444] font-bold">
              <span>{stockShoes} Units</span>
              <span className="flex items-center gap-1">
                <Icons.Alert /> Low Stock Alert
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Demand Forecast */}
      <div className="bg-[#141414] border border-[#2A2A2A] rounded-xl p-6 relative overflow-hidden">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Icons.Chart /> AI Demand Forecast
        </h3>
        <div className="space-y-4">
          <div className="p-3 bg-[#1A1A1A] rounded-lg border border-[#333]">
            <p className="text-xs text-[#A8A8A8] mb-1">Prediction</p>
            <p className="text-sm font-medium">Stock +200 Jackets by Friday</p>
          </div>
          <div className="p-3 bg-[#1A1A1A] rounded-lg border border-[#333]">
            <p className="text-xs text-[#A8A8A8] mb-1">Reasoning</p>
            <p className="text-sm font-medium">
              Predicted temperature drop in Delhi NCR region.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-[#FFD84D]"></div>
      </div>

      {/* Workforce */}
      <div className="col-span-1 bg-[#141414] border border-[#2A2A2A] rounded-xl p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Icons.Users /> Staff Utilization
        </h3>
        <div className="space-y-4">
          {[
            { n: "Rohit Sharma", r: "Billing", s: "92%", c: "text-[#10B981]" },
            { n: "Neha Verma", r: "Floor Ops", s: "88%", c: "text-[#10B981]" },
            { n: "Aman Gupta", r: "Inventory", s: "45%", c: "text-[#F59E0B]" },
          ].map((p, i) => (
            <div
              key={i}
              className="flex justify-between items-center p-2 hover:bg-[#1A1A1A] rounded transition-colors"
            >
              <div>
                <p className="text-sm font-medium">{p.n}</p>
                <p className="text-xs text-[#666]">{p.r}</p>
              </div>
              <span className={`text-sm font-bold ${p.c}`}>{p.s}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Audit Logs */}
      <div className="col-span-2 bg-[#141414] border border-[#2A2A2A] rounded-xl p-6">
        <h3 className="font-bold mb-4 flex items-center gap-2">
          <Icons.Shield /> Immutable Audit Trail
        </h3>
        <table className="w-full text-sm text-left text-[#A8A8A8]">
          <thead className="text-xs uppercase bg-[#0B0B0B] text-white">
            <tr>
              <th className="px-4 py-3 rounded-l-lg">Time</th>
              <th className="px-4 py-3">Action</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3 rounded-r-lg">Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                t: "10:42 AM",
                a: "Stock Update (Manual)",
                u: "Manager (Delhi)",
                s: "Locked",
              },
              {
                t: "10:15 AM",
                a: "Price Override",
                u: "Rohit Sharma",
                s: "Flagged",
              },
              {
                t: "09:30 AM",
                a: "System Login",
                u: "Neha Verma",
                s: "Verified",
              },
            ].map((Row, i) => (
              <tr key={i} className="border-b border-[#222] hover:bg-[#111]">
                <td className="px-4 py-3">{Row.t}</td>
                <td className="px-4 py-3 text-white">{Row.a}</td>
                <td className="px-4 py-3">{Row.u}</td>
                <td className="px-4 py-3 flex items-center gap-1">
                  <Icons.Lock /> {Row.s}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const HealthcareDashboard = () => (
  <div className="grid grid-cols-3 gap-6 animate-fade-in-up">
    {/* Compliance Layer */}
    <div className="col-span-3 bg-[#141414] border border-[#2A2A2A] rounded-xl p-6 flex justify-between items-center">
      <div>
        <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
          <Icons.Shield /> Clinical Compliance Mode Active
        </h3>
        <p className="text-[#A8A8A8] text-sm">
          Patient data is encrypted. CEO view restricted to operational metadata
          only.
        </p>
      </div>
      <div className="px-4 py-2 bg-[#10B98120] border border-[#10B981] text-[#10B981] rounded-lg text-sm font-bold flex items-center gap-2">
        <Icons.Check /> NABH Compliant
      </div>
    </div>

    {/* Staff Heatmap */}
    <div className="col-span-2 bg-[#141414] border border-[#2A2A2A] rounded-xl p-6">
      <h3 className="font-bold mb-6">Shift Scheduling Heatmap</h3>
      <div className="grid grid-cols-6 gap-2 text-center text-xs">
        <div className="text-[#A8A8A8] mb-2">Mon</div>
        <div className="text-[#A8A8A8] mb-2">Tue</div>
        <div className="text-[#A8A8A8] mb-2">Wed</div>
        <div className="text-[#A8A8A8] mb-2">Thu</div>
        <div className="text-[#A8A8A8] mb-2">Fri</div>
        <div className="text-[#A8A8A8] mb-2">Sat</div>

        {/* Row 1 */}
        <div className="p-3 bg-[#1A1A1A] rounded text-[#555]">Off</div>
        <div className="p-3 bg-[#FFD84D] text-black font-bold rounded shadow-[0_0_10px_#FFD84D50]">
          ICU
        </div>
        <div className="p-3 bg-[#1A1A1A] rounded text-white">OPD</div>
        <div className="p-3 bg-[#FFD84D] text-black font-bold rounded">ICU</div>
        <div className="p-3 bg-[#1A1A1A] rounded text-white">Gen</div>
        <div className="p-3 bg-[#1A1A1A] rounded text-white">Gen</div>
      </div>
      <p className="mt-4 text-sm text-[#A8A8A8] border-l-2 border-[#FFD84D] pl-3">
        Insight: ICU staffing below optimal levels for Tuesday Night Shift.
      </p>
    </div>

    {/* Logs */}
    <div className="col-span-1 bg-[#141414] border border-[#2A2A2A] rounded-xl p-6">
      <h3 className="font-bold mb-4">Access Logs</h3>
      <div className="space-y-4">
        {[
          {
            msg: "Patient #492 File Accessed",
            time: "2m ago",
            user: "Dr. A. Singh",
          },
          {
            msg: "Pharmacy Inventory Edit",
            time: "15m ago",
            user: "Staff Nurse",
          },
          { msg: "Shift Swap Request", time: "1h ago", user: "Admin" },
        ].map((log, i) => (
          <div
            key={i}
            className="text-sm border-b border-[#222] pb-2 last:border-0"
          >
            <p className="text-white font-medium">{log.msg}</p>
            <div className="flex justify-between mt-1 text-xs text-[#666]">
              <span>{log.user}</span>
              <span>{log.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const SaaSDashboard = () => (
  <div className="grid grid-cols-3 gap-6 animate-fade-in-up">
    {/* Ops */}
    <div className="col-span-1 bg-[#141414] border border-[#2A2A2A] rounded-xl p-6">
      <h3 className="font-bold mb-6 flex items-center gap-2">
        <Icons.Server /> System Health
      </h3>
      <div className="flex items-center justify-center mb-6 relative">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="60"
            fill="none"
            stroke="#333"
            strokeWidth="8"
          />
          <circle
            cx="64"
            cy="64"
            r="60"
            fill="none"
            stroke="#10B981"
            strokeWidth="8"
            strokeDasharray="377"
            strokeDashoffset="10"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className="text-3xl font-bold">99.9%</span>
          <span className="text-xs text-[#A8A8A8]">Uptime</span>
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-[#A8A8A8]">
          <span>API Latency</span>
          <span className="text-white">42ms</span>
        </div>
        <div className="flex justify-between text-[#A8A8A8]">
          <span>Error Rate</span>
          <span className="text-[#10B981]">0.01%</span>
        </div>
      </div>
    </div>

    {/* Revenue Mapping */}
    <div className="col-span-2 bg-[#141414] border border-[#2A2A2A] rounded-xl p-6">
      <h3 className="font-bold mb-6">Feature-to-Revenue Mapping</h3>
      <div className="space-y-5">
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-medium">Payments Module</span>
            <span className="font-bold text-[#FFD84D]">
              {formatCurrency(1240000)}
            </span>
          </div>
          <div className="h-3 bg-[#2A2A2A] rounded-full overflow-hidden">
            <div className="h-full bg-[#FFD84D] w-[85%]"></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-medium">Analytics Tool</span>
            <span className="font-bold text-white">
              {formatCurrency(320000)}
            </span>
          </div>
          <div className="h-3 bg-[#2A2A2A] rounded-full overflow-hidden">
            <div className="h-full bg-[#333] w-[35%]"></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-medium text-[#A8A8A8]">Legacy Reporting</span>
            <span className="font-bold text-[#A8A8A8]">
              {formatCurrency(45000)}
            </span>
          </div>
          <div className="h-3 bg-[#2A2A2A] rounded-full overflow-hidden">
            <div className="h-full bg-[#333] w-[5%]"></div>
          </div>
        </div>
      </div>
      <div className="mt-6 p-4 bg-[#EF444410] border border-[#EF444430] rounded-lg flex items-start gap-3">
        <Icons.Alert />
        <div>
          <h4 className="text-sm font-bold text-[#EF4444]">
            Focus Drift Detected
          </h4>
          <p className="text-xs text-[#A8A8A8] mt-1">
            25% of engineering hours spent on 'Legacy Reporting' which drives
            only 2% of revenue.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const Dashboard = ({ user }: { user: UserState }) => {
  const revenue = useLiveValue(1200000, 20000);
  const health = useLiveValue(94, 3);

  return (
    <div className="min-h-screen bg-[#0B0B0B] pt-20 px-6 pb-20">
      {/* Header */}
      <div className="flex justify-between items-end mb-8 border-b border-[#2A2A2A] pb-6">
        <div>
          <p className="text-[#A8A8A8] text-sm mb-1">
            {user.businessName} • {user.industry}
          </p>
          <h1 className="text-3xl font-bold">
            Good Afternoon, {user.name.split(" ")[0]}
          </h1>
        </div>
        <div className="text-right">
          <p className="text-xs text-[#A8A8A8]">Global Status</p>
          <p className="text-[#10B981] font-bold flex items-center gap-1 justify-end">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>{" "}
            Operational
          </p>
        </div>
      </div>

      {/* Common KPI Layer */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <KPI
          label="Total Revenue"
          value={formatCurrency(revenue)}
          trend="+12.5%"
          positive={true}
        />
        <KPI
          label="Operational Health"
          value={`${health}%`}
          trend="+2.4%"
          positive={true}
        />
        <KPI label="Compliance Score" value="98/100" />
        <KPI
          label="Active Alerts"
          value="3"
          trend="Critical"
          positive={false}
        />
      </div>

      {/* Industry Specific Dashboard */}
      {user.industry === "Retail" && <RetailDashboard />}
      {user.industry === "Healthcare" && <HealthcareDashboard />}
      {user.industry === "SaaS" && <SaaSDashboard />}
    </div>
  );
};

// --- MAIN APP ---

const App = () => {
  const [view, setView] = useState<View>("landing");
  const [user, setUser] = useState<UserState | null>(null);

  return (
    <div className="min-h-screen text-white selection:bg-[#FFD84D] selection:text-black">
      <Navbar onViewChange={setView} />

      {view === "landing" && <LandingPage onViewChange={setView} />}

      {view === "auth" && <AuthPage onComplete={() => setView("onboarding")} />}

      {view === "onboarding" && (
        <OnboardingFlow
          onComplete={(data) => {
            setUser(data);
            setView("dashboard");
          }}
        />
      )}

      {view === "dashboard" && user && <Dashboard user={user} />}
    </div>
  );
};

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
