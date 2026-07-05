'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

// ─── Brand tokens ─────────────────────────────────────────────────────────────
// Motion Canada: red #CC0000, black #111111

// ─── Types ────────────────────────────────────────────────────────────────────

interface WorkOrder {
  partNumber: string;
  woNumber: string;
  hoseType: string;
  fitting1: string;
  fitting2: string;
  length: string;
  jacketing: string;
  jacketingType: string;
  wrapped: boolean;
  quantity: number;
  labels: number;
  due: string;
  status: 'pending' | 'in-progress' | 'complete';
}

interface AssemblyStep {
  id: number;
  label: string;
  status: 'done' | 'active' | 'pending';
}

interface PerformanceMerit {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  variant: 'gold' | 'green' | 'red' | 'gray';
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const WORK_ORDER: WorkOrder = {
  partNumber: '1176983',
  woNumber: '20485',
  hoseType: '8 MXT',
  fitting1: '8G-8MJ',
  fitting2: '8G-8FFJX90S',
  length: '30 in',
  jacketing: 'Polyethylene 16 PSB',
  jacketingType: 'Flame retardant',
  wrapped: true,
  quantity: 12,
  labels: 1,
  due: 'Today 15:30',
  status: 'in-progress',
};

const ASSEMBLY_STEPS: AssemblyStep[] = [
  { id: 1, label: '30 in',                             status: 'done'    },
  { id: 2, label: 'Pick up the fittings',              status: 'done'    },
  { id: 3, label: 'Crimp fittings (both ends)',        status: 'active'  },
  { id: 4, label: 'Apply PE flame-retardant jacket',   status: 'pending' },
  { id: 5, label: 'Pressure test · attach labels',     status: 'pending' },
  { id: 6, label: 'Final inspection & sign-off',       status: 'pending' },
];

const MERITS: PerformanceMerit[] = [
  { id: 'streak', title: '12-day streak',    description: 'Zero NCR reports',       unlocked: true,  variant: 'gold'  },
  { id: 'safety', title: 'Safety star',      description: 'TPM check complete',     unlocked: true,  variant: 'green' },
  { id: 'pace',   title: 'On pace',          description: 'Above daily target',     unlocked: true,  variant: 'red'   },
  { id: 'master', title: 'Master assembler', description: 'Locked — 30-day streak', unlocked: false, variant: 'gray'  },
];

const STREAK_DAYS = [
  { label: 'M', done: true,  today: false },
  { label: 'T', done: true,  today: false },
  { label: 'W', done: true,  today: false },
  { label: 'T', done: true,  today: true  },
  { label: 'F', done: false, today: false },
];

// ─── Nav items ────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: 'dashboard',   icon: '⊞',  label: 'Dashboard'  },
  { id: 'stats',       icon: '📊', label: 'Statistics' },
  { id: 'training',    icon: '🎓', label: 'Training'   },
  { id: 'standards',   icon: '📋', label: 'Standards'  },
  { id: 'inventory',   icon: '📦', label: 'Inventory'  },
  { id: 'maintenance', icon: '🔧', label: 'TPM'        },
];

// ─── Top navbar (with logout) ─────────────────────────────────────────────────

function TopNavbar() {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    try {
      await fetch('/api/logout', { method: 'POST' });
      window.location.href = '/'; 
    } catch {
      setLoggingOut(false);
    }
  }

  return (
    <header className="h-14 bg-black flex items-center justify-between px-6 shadow-md">
      <div className="flex items-center gap-4">
        <Image
          src="/motionLogo.png"
          alt="Motion Canada"
          width={120}
          height={36}
          className="object-contain"
          priority
        />
        <span className="hidden sm:block text-xs font-semibold uppercase tracking-widest text-gray-400 border-l border-gray-700 pl-4">
          Hydraulic Hose Manufacturing
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400 hidden md:block">Operator portal</span>
        <div className="w-8 h-8 rounded-full bg-[#CC0000] flex items-center justify-center text-white text-xs font-bold select-none">
          OP
        </div>

        {/* Logout button */}
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-300 hover:text-white bg-transparent hover:bg-gray-800 border border-gray-700 hover:border-gray-500 px-3 py-1.5 rounded transition-all disabled:opacity-50"
        >
          {loggingOut ? (
            <><span className="animate-spin text-sm">⟳</span> Signing out…</>
          ) : (
            <><span className="text-sm">→</span> Log out</>
          )}
        </button>
      </div>
    </header>
  );
}

// ─── Side nav ─────────────────────────────────────────────────────────────────

function SideNav() {
  const [active, setActive] = useState('dashboard');

  return (
    <aside className="w-16 bg-black border-r border-gray-800 flex flex-col items-center py-4 gap-1 min-h-full">
      {NAV_ITEMS.map((item) => (
        <button
          key={item.id}
          onClick={() => setActive(item.id)}
          title={item.label}
          className={`w-12 h-12 rounded-lg flex flex-col items-center justify-center gap-0.5 text-[9px] font-medium uppercase tracking-wide transition-all
            ${active === item.id
              ? 'bg-[#CC0000] text-white'
              : 'text-gray-500 hover:bg-gray-800 hover:text-white'
            }`}
        >
          <span className="text-base leading-none">{item.icon}</span>
          <span className="leading-none">{item.label}</span>
        </button>
      ))}

      <div className="mt-auto flex flex-col items-center gap-1">
        <div className="w-8 border-t border-gray-800 mb-1" />
        <button
          title="Profile"
          className="w-12 h-12 rounded-lg flex flex-col items-center justify-center gap-0.5 text-[9px] uppercase tracking-wide text-gray-500 hover:bg-gray-800 hover:text-white transition-all"
        >
          <span className="text-base leading-none">👤</span>
          <span className="leading-none">Profile</span>
        </button>
      </div>
    </aside>
  );
}

// ─── Work order header ────────────────────────────────────────────────────────

function WorkOrderHeader({ wo }: { wo: WorkOrder }) {
  const statusConfig: Record<WorkOrder['status'], { label: string; className: string }> = {
    'pending':     { label: 'Pending',     className: 'bg-yellow-100 text-yellow-800' },
    'in-progress': { label: 'In progress', className: 'bg-red-100 text-[#CC0000]'     },
    'complete':    { label: 'Complete',    className: 'bg-green-100 text-green-800'   },
  };
  const { label: statusLabel, className: statusClass } = statusConfig[wo.status];

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden mb-6 shadow-sm">
      <div className="h-1 bg-[#CC0000]" />
      <div className="p-4">
        <div className="flex items-center gap-3 mb-3 flex-wrap">
          <span className="bg-black text-white text-xs font-semibold px-3 py-1 rounded tracking-wide">
            Work order
          </span>
          <span className="text-xl font-bold text-black">Part&nbsp;#{wo.partNumber}</span>
          <span className="text-sm text-gray-400">{wo.woNumber}</span>
          <span className={`ml-auto text-xs font-semibold px-3 py-1 rounded-full ${statusClass}`}>
            {statusLabel}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          <WorkOrderField label="Hose type"    value={wo.hoseType}   highlight />
          <WorkOrderField label="Fitting End 1" value={wo.fitting1} />
          <WorkOrderField label="Fitting End 2" value={wo.fitting2} />
          <WorkOrderField label="Length"        value={wo.length} />
          <WorkOrderField
            label="Jacketing"
            value={wo.wrapped ? `✔ ${wo.jacketing} – ${wo.jacketingType}` : 'None'}
            success={wo.wrapped}
          />
          <WorkOrderField label="Qty / labels"  value={`${wo.quantity} pcs · ${wo.labels} labels`} />
          <WorkOrderField label="Due"           value={wo.due} urgent />
        </div>
      </div>
    </div>
  );
}

function WorkOrderField({
  label, value, highlight = false, success = false, urgent = false,
}: {
  label: string; value: string; highlight?: boolean; success?: boolean; urgent?: boolean;
}) {
  const textColor = highlight ? 'text-[#CC0000]'
    : success  ? 'text-green-700'
    : urgent   ? 'text-black font-semibold'
    : 'text-gray-800';

  return (
    <div className="bg-gray-50 border border-gray-100 rounded-md px-3 py-2">
      <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">{label}</p>
      <p className={`text-sm font-medium truncate ${textColor}`}>{value}</p>
    </div>
  );
}

// ─── Assembly steps ───────────────────────────────────────────────────────────

function AssemblySteps({ steps }: { steps: AssemblyStep[] }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
      <div className="h-1 bg-black" />
      <div className="p-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Assembly steps</h2>
        <ol className="flex flex-col gap-3">
          {steps.map((step) => (
            <li key={step.id} className="flex items-center gap-3 text-sm">
              <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border-2
                ${step.status === 'done'    ? 'bg-green-100 text-green-700 border-green-400'  : ''}
                ${step.status === 'active'  ? 'bg-[#CC0000] text-white border-[#CC0000]'       : ''}
                ${step.status === 'pending' ? 'bg-gray-100 text-gray-400 border-gray-200'     : ''}`}
              >
                {step.status === 'done' ? '✓' : step.id}
              </span>
              <span className={
                step.status === 'done'   ? 'text-gray-600 line-through' :
                step.status === 'active' ? 'text-black font-semibold'   : 'text-gray-400'
              }>
                {step.label}
              </span>
              {step.status === 'active' && (
                <span className="ml-auto text-[10px] font-semibold uppercase tracking-wide bg-red-50 text-[#CC0000] px-2 py-0.5 rounded-full border border-red-200">
                  In progress
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

// ─── Today's targets ──────────────────────────────────────────────────────────

function TargetBar({ label, value, max, display, color = 'red' }: {
  label: string; value: number; max: number; display: string;
  color?: 'red' | 'green' | 'amber' | 'black';
}) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const barColor  = { red: 'bg-[#CC0000]', green: 'bg-green-500', amber: 'bg-amber-400', black: 'bg-black' }[color];
  const textColor = { red: 'text-[#CC0000]', green: 'text-green-700', amber: 'text-amber-700', black: 'text-black' }[color];

  return (
    <div className="mb-4">
      <div className="flex justify-between text-xs mb-1.5">
        <span className="text-gray-500">{label}</span>
        <span className={`font-semibold ${textColor}`}>{display}</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full transition-all ${barColor}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function TodayTargets() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
      <div className="h-1 bg-[#CC0000]" />
      <div className="p-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Today's targets</h2>
        <TargetBar label="Assemblies completed" value={7}  max={12}  display="7 / 12"     color="red"   />
        <TargetBar label="On-time delivery"      value={6}  max={7}   display="6 / 7"      color="green" />
        <TargetBar label="NCR issues today"      value={0}  max={1}   display="0 issues ✔" color="green" />
        <TargetBar label="Material waste vs std" value={72} max={100} display="+3% over"   color="amber" />
      </div>
    </div>
  );
}

// ─── Performance merits ───────────────────────────────────────────────────────

function PerformanceMerits({ merits }: { merits: PerformanceMerit[] }) {
  const variantStyles: Record<PerformanceMerit['variant'], string> = {
    gold:  'bg-amber-50  text-amber-800  border-amber-300',
    green: 'bg-green-50  text-green-800  border-green-300',
    red:   'bg-red-50    text-[#CC0000]  border-red-300',
    gray:  'bg-gray-50   text-gray-400   border-gray-200',
  };
  const variantIcons: Record<PerformanceMerit['variant'], string> = {
    gold: '🔥', green: '🛡️', red: '⚡', gray: '⭐',
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm">
      <div className="h-1 bg-black" />
      <div className="p-4">
        <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Performance merits</h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          {merits.map((merit) => (
            <div key={merit.id} className={`flex items-center gap-2 border rounded-lg px-3 py-2.5 ${variantStyles[merit.variant]} ${!merit.unlocked ? 'opacity-50' : ''}`}>
              <span className="text-xl shrink-0">{variantIcons[merit.variant]}</span>
              <div>
                <p className="text-xs font-bold leading-tight">{merit.title}</p>
                <p className="text-[11px] leading-tight opacity-75">{merit.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <span className="text-xs text-gray-500 font-medium">Zero-NCR days this week:</span>
          <div className="flex gap-1.5">
            {STREAK_DAYS.map((day, i) => (
              <div key={i} className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold border-2
                ${day.today ? 'bg-[#CC0000] text-white border-[#CC0000]'
                  : day.done ? 'bg-green-100 text-green-700 border-green-400'
                  : 'bg-gray-100 text-gray-400 border-gray-200'}`}
              >
                {day.label}
              </div>
            ))}
          </div>
          <span className="text-xs font-bold text-green-700">4 / 5 days</span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-50 border border-gray-100 rounded-lg px-4 py-3">
            <p className="text-[11px] text-gray-400 mb-1">NCR-free days (month)</p>
            <p className="text-2xl font-bold text-green-600">19</p>
            <p className="text-[11px] text-gray-400">of 22 working days</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-lg px-4 py-3">
            <p className="text-[11px] text-gray-400 mb-1">Assemblies this week</p>
            <p className="text-2xl font-bold text-[#CC0000]">47</p>
            <p className="text-[11px] text-gray-400">target: 60</p>
          </div>
          <div className="bg-gray-50 border border-gray-100 rounded-lg px-4 py-3">
            <p className="text-[11px] text-gray-400 mb-1">Training modules</p>
            <p className="text-2xl font-bold text-amber-600">3/5</p>
            <p className="text-[11px] text-gray-400">in progress</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function OperatorDashboardPage() {
  const [showSteps,  setShowSteps]  = useState(true);
  const [showMerits, setShowMerits] = useState(true);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <TopNavbar />

      <div className="flex flex-1">
        <SideNav />

        <main className="flex-1 p-6 overflow-auto">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-1 h-8 bg-[#CC0000] rounded-full" />
            <h1 className="text-2xl font-bold text-black">Operator Dashboard</h1>
          </div>
          <p className="text-sm text-gray-500 mb-6 ml-4">
            Hydraulic Hose Manufacturing · Motion Canada
          </p>

          <WorkOrderHeader wo={WORK_ORDER} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div>
              <button
                onClick={() => setShowSteps(!showSteps)}
                className="bg-black text-white text-sm font-semibold px-4 py-2 rounded hover:bg-[#CC0000] transition-colors mb-4"
              >
                {showSteps ? 'Hide' : 'View'} Assembly Steps
              </button>
              {showSteps && <AssemblySteps steps={ASSEMBLY_STEPS} />}
            </div>
            <TodayTargets />
          </div>

          <div>
            <button
              onClick={() => setShowMerits(!showMerits)}
              className="bg-black text-white text-sm font-semibold px-4 py-2 rounded hover:bg-[#CC0000] transition-colors mb-4"
            >
              {showMerits ? 'Hide' : 'View'} Performance Merits
            </button>
            {showMerits && <PerformanceMerits merits={MERITS} />}
          </div>
        </main>
      </div>
    </div>
  );
}