import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Bell,
  Settings,
  Sparkles,
  BarChart3,
  LayoutGrid,
  MessageSquare,
  ArrowRight,
  ChevronRight,
  Bot,
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  CalendarRange,
  AlertTriangle,
  Gamepad2,
} from "lucide-react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const engagementData = [
  { day: "23 Nov", value: 37000 },
  { day: "24", value: 45500 },
  { day: "25", value: 40100 },
  { day: "26", value: 41000 },
  { day: "27", value: 36600 },
  { day: "28", value: 43700 },
  { day: "29", value: 34500 },
  { day: "30", value: 47200 },
];

const revenueData = [
  { month: "Jan", revenue: 49000 },
  { month: "Feb", revenue: 54000 },
  { month: "Mar", revenue: 49000 },
  { month: "Apr", revenue: 47000 },
  { month: "May", revenue: 59000 },
  { month: "Jun", revenue: 78000 },
  { month: "Jul", revenue: 60000 },
  { month: "Aug", revenue: 68000 },
  { month: "Sep", revenue: 55000 },
  { month: "Oct", revenue: 50000 },
  { month: "Nov", revenue: 47000 },
  { month: "Dec", revenue: 26000 },
];

const sourceRows = [
  ["Reddit campaign", 4321, "+84%"],
  ["Discord reactivation", 4033, "-8%"],
  ["Battle pass banner", 3128, "+2%"],
  ["Event push notif", 2104, "+33%"],
  ["Streamer referral", 2003, "+30%"],
  ["Patch note clickthrough", 1894, "+15%"],
  ["Inactive segment", 405, "-12%"],
];

const workshopCards = [
  {
    tag: "LIVE-OPS",
    title: "Event Planning Workshop",
    text: "Explore suggested event cadences, retention risks, and player fatigue signals across seasonal content.",
  },
  {
    tag: "CASE STUDY",
    title: "Community Sentiment Hub",
    text: "Cluster player feedback from Reddit, Discord, and support tickets into actionable themes for designers.",
  },
  {
    tag: "GUIDE",
    title: "Battle Pass Tuning Flow",
    text: "Walk through reward balance, progression pacing, and conversion tradeoffs with a guided decision form.",
  },
  {
    tag: "METRICS",
    title: "Churn Intervention Dashboard",
    text: "Identify slipping cohorts, compare update impact, and surface next-best actions before players disengage.",
  },
  {
    tag: "AI",
    title: "AI Insight Review",
    text: "Review model-generated recommendations, confidence scores, and human approval steps for each suggestion.",
  },
  {
    tag: "OPS",
    title: "Cross-Team Planning Board",
    text: "Coordinate design, economy, and community management decisions in one shared workspace.",
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function NavButton({ active, icon: Icon, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition",
        active
          ? "bg-neutral-900 text-white shadow"
          : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900"
      )}
    >
      <Icon className="h-4 w-4" />
      {children}
    </button>
  );
}

function Shell({ page, setPage, children }) {
  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <div className="mx-auto max-w-[1480px] px-6 py-6">
        <div className="overflow-hidden rounded-[28px] border border-neutral-200 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          <header className="flex items-center justify-between border-b border-neutral-200 px-8 py-5">
            <div className="flex items-center gap-8">
              <div>
                <div className="text-2xl font-black tracking-[0.18em] text-violet-500">META OPS</div>
                <div className="mt-1 text-xs uppercase tracking-[0.22em] text-neutral-400">
                  AI Live-Service Intelligence
                </div>
              </div>
              <div className="hidden items-center gap-2 md:flex">
                <NavButton active={page === "dashboard"} icon={LayoutGrid} onClick={() => setPage("dashboard")}>
                  Dashboard
                </NavButton>
                <NavButton active={page === "workshop"} icon={MessageSquare} onClick={() => setPage("workshop")}>
                  Workshop
                </NavButton>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-2xl border border-neutral-200 bg-neutral-50 px-3 py-2 md:flex md:w-[320px]">
                <Search className="h-4 w-4 text-neutral-400" />
                <input
                  className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
                  placeholder="Search analysis, players, events..."
                />
              </div>
              <button className="rounded-xl border border-neutral-200 p-2 text-neutral-500 hover:bg-neutral-100">
                <BarChart3 className="h-4 w-4" />
              </button>
              <button className="rounded-xl border border-neutral-200 p-2 text-neutral-500 hover:bg-neutral-100">
                <Settings className="h-4 w-4" />
              </button>
              <button className="rounded-xl border border-neutral-200 p-2 text-neutral-500 hover:bg-neutral-100">
                <Bell className="h-4 w-4" />
              </button>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700">
                LW
              </div>
            </div>
          </header>

          <main className="bg-[radial-gradient(circle_at_top_left,rgba(139,92,246,0.09),transparent_22%),linear-gradient(to_bottom,#fff,#fbfbfb)] p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value, delta, icon: Icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[24px] border border-neutral-200 bg-white p-6 shadow-sm"
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm font-semibold text-neutral-600">{title}</div>
          <div className="mt-4 text-5xl font-semibold tracking-tight">{value}</div>
          <div className="mt-3 text-sm text-neutral-500">{delta}</div>
        </div>
        <div className="rounded-2xl bg-violet-50 p-3 text-violet-600">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </motion.div>
  );
}

function ChatbotPanel() {
  const [prompt, setPrompt] = useState("");
  const suggestions = useMemo(
    () => [
      "Summarize current event backlash",
      "Suggest a lower-fatigue weekend event",
      "Compare battle pass performance by region",
    ],
    []
  );

  return (
    <div className="rounded-[24px] border border-violet-300 bg-white p-5 shadow-[0_8px_30px_rgba(139,92,246,0.12)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-violet-100 p-2 text-violet-700">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold">AI Assistant</div>
            <div className="text-xs text-neutral-500">Live-ops analysis co-pilot</div>
          </div>
        </div>
        <button className="rounded-xl bg-violet-600 px-3 py-2 text-sm font-medium text-white hover:bg-violet-700">
          Generate
        </button>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
        <div className="text-sm font-medium text-neutral-700">How can I help?</div>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask for event suggestions, churn analysis, or sentiment summaries..."
          className="mt-3 h-28 w-full resize-none rounded-2xl border border-neutral-200 bg-white p-3 text-sm outline-none placeholder:text-neutral-400 focus:border-violet-300"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setPrompt(s)}
              className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs text-neutral-600 hover:border-violet-200 hover:text-violet-700"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-violet-50 p-4 text-sm text-neutral-700">
        <div className="mb-2 flex items-center gap-2 font-semibold text-violet-800">
          <Sparkles className="h-4 w-4" /> Suggested action
        </div>
        Player fatigue is rising after 5 consecutive daily quest events. Consider a shorter weekend-only event with higher-value rewards to improve participation without increasing grind.
      </div>
    </div>
  );
}

function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <div className="text-sm font-medium uppercase tracking-[0.2em] text-violet-500">Overview</div>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">Live-ops intelligence dashboard</h1>
          <p className="mt-3 max-w-3xl text-neutral-600">
            Monitor player engagement, revenue performance, and AI-generated suggestions for future events, battle passes, and community management.
          </p>
        </div>
        <div className="flex gap-2 rounded-2xl border border-neutral-200 bg-white p-1 shadow-sm">
          <button className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white">Overview</button>
          <button className="rounded-xl px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100">Details</button>
          <button className="rounded-xl px-4 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100">Analysis</button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <MetricCard title="Revenue this month" value="$45,678.90" delta="+20% month over month" icon={DollarSign} />
        <MetricCard title="Current active players" value="2,405" delta="+33% month over month" icon={Users} />
        <MetricCard title="Player engagement index" value="10,353" delta="-8% month over month" icon={Activity} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.45fr_1fr]">
        <div className="rounded-[24px] border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">Player engagement index</div>
              <div className="text-sm text-neutral-500">Daily activity trend for the latest event cycle</div>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
              <TrendingUp className="h-3.5 w-3.5" /> Recovered on final day
            </div>
          </div>
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#ededed" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} width={55} />
                <Tooltip />
                <Line type="monotone" dataKey="value" stroke="currentColor" strokeWidth={4} dot={{ r: 0 }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-5">
          <ChatbotPanel />
          <div className="rounded-[24px] border border-neutral-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="font-semibold">Future event suggestion</div>
                <div className="text-sm text-neutral-500">Model-backed recommendation</div>
              </div>
              <CalendarRange className="h-5 w-5 text-neutral-400" />
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
              <div className="text-sm font-semibold">Weekend guild rally</div>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                Run a 3-day cooperative event with compact objectives, cosmetic rewards, and reduced daily task pressure. Best fit for the current engagement dip and community sentiment around grind fatigue.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                <div className="rounded-2xl bg-white p-3">
                  <div className="text-neutral-500">Confidence</div>
                  <div className="mt-1 font-semibold">82%</div>
                </div>
                <div className="rounded-2xl bg-white p-3">
                  <div className="text-neutral-500">Retention lift</div>
                  <div className="mt-1 font-semibold">+6.4%</div>
                </div>
                <div className="rounded-2xl bg-white p-3">
                  <div className="text-neutral-500">Risk</div>
                  <div className="mt-1 font-semibold">Low</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_1.45fr]">
        <div className="rounded-[24px] border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="mb-4 font-semibold">Traffic and conversion sources</div>
          <div className="overflow-hidden rounded-2xl border border-neutral-200">
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-50 text-neutral-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Source</th>
                  <th className="px-4 py-3 font-medium">Sessions</th>
                  <th className="px-4 py-3 font-medium">Change</th>
                </tr>
              </thead>
              <tbody>
                {sourceRows.map(([source, sessions, change]) => (
                  <tr key={source + sessions} className="border-t border-neutral-100">
                    <td className="px-4 py-3">{source}</td>
                    <td className="px-4 py-3">{sessions}</td>
                    <td className={cn("px-4 py-3 font-medium", String(change).startsWith("-") ? "text-rose-600" : "text-emerald-600")}>
                      {change}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-[24px] border border-neutral-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <div className="font-semibold">Revenue by month</div>
              <div className="text-sm text-neutral-500">Annual live-ops revenue trend</div>
            </div>
            <div className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">Updated 2h ago</div>
          </div>
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 20, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#ededed" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={12} />
                <YAxis tickLine={false} axisLine={false} fontSize={12} width={60} />
                <Tooltip />
                <Bar dataKey="revenue" radius={[10, 10, 0, 0]} fill="currentColor" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkshopPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3 text-violet-500">
            <div className="rounded-2xl bg-violet-100 p-3">
              <Sparkles className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold uppercase tracking-[0.25em]">Workshop</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Decision workflow design hub</h1>
          <p className="mt-3 max-w-3xl text-neutral-600">
            Explore guided templates for event design, sentiment review, battle pass tuning, and cross-team planning. This page is a showcase area for workflow mockups and case-study style tools.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-2xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-black">
          Open latest workflow <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {workshopCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group overflow-hidden rounded-[26px] border border-neutral-200 bg-white shadow-sm"
          >
            <div className={cn(
              "relative h-52 overflow-hidden border-b border-neutral-200",
              i % 3 === 0 && "bg-[linear-gradient(135deg,#f7d7de,#f7ecef)]",
              i % 3 === 1 && "bg-[linear-gradient(135deg,#f9d8d8,#f5ece6)]",
              i % 3 === 2 && "bg-[linear-gradient(135deg,#e8e1ff,#efeafd)]"
            )}>
              <div className="absolute inset-5 rounded-[20px] border border-white/70 bg-white/85 shadow-[0_10px_30px_rgba(0,0,0,0.08)] backdrop-blur">
                <div className="flex h-full flex-col p-4">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold uppercase tracking-[0.18em] text-violet-500">{card.tag}</div>
                    <ChevronRight className="h-4 w-4 text-neutral-400 transition group-hover:translate-x-1" />
                  </div>
                  <div className="mt-4 grid flex-1 grid-cols-3 gap-2">
                    <div className="rounded-xl bg-neutral-100" />
                    <div className="rounded-xl bg-neutral-100" />
                    <div className="rounded-xl bg-neutral-100" />
                    <div className="col-span-2 rounded-xl bg-neutral-100" />
                    <div className="rounded-xl bg-violet-100" />
                    <div className="col-span-3 rounded-xl bg-neutral-100" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-semibold tracking-tight">{card.title}</div>
              <p className="mt-4 text-base leading-7 text-neutral-600">{card.text}</p>
              <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-neutral-900">
                View mockup <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_420px]">
        <div className="rounded-[26px] border border-neutral-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <div className="font-semibold">Prototype workflow preview</div>
              <div className="text-sm text-neutral-500">Example: guided event creation with AI review</div>
            </div>
            <div className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
              Draft mode
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
              <div className="mb-3 text-sm font-semibold">Workflow steps</div>
              <div className="space-y-3">
                {[
                  "Choose event goal",
                  "Select audience segment",
                  "Tune reward structure",
                  "Review AI risk flags",
                  "Publish for approval",
                ].map((step, idx) => (
                  <div key={step} className="flex items-center gap-3 rounded-2xl bg-white p-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-sm font-semibold text-violet-700">
                      {idx + 1}
                    </div>
                    <div className="font-medium">{step}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-violet-200 bg-violet-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-violet-800">
                <AlertTriangle className="h-4 w-4" /> AI review summary
              </div>
              <div className="rounded-2xl bg-white p-4 text-sm leading-6 text-neutral-700">
                Proposed event has strong revenue potential, but player fatigue risk is moderate for highly active users. Consider replacing daily mandatory tasks with optional co-op milestones.
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white p-3">
                  <div className="text-xs text-neutral-500">Sentiment risk</div>
                  <div className="mt-1 font-semibold">Moderate</div>
                </div>
                <div className="rounded-2xl bg-white p-3">
                  <div className="text-xs text-neutral-500">Revenue outlook</div>
                  <div className="mt-1 font-semibold">High</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[26px] border border-neutral-200 bg-neutral-900 p-6 text-white shadow-sm">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-white/10 p-3">
              <Gamepad2 className="h-5 w-5" />
            </div>
            <div>
              <div className="font-semibold">Why this prototype works</div>
              <div className="text-sm text-neutral-400">A cleaner B2B story for game studios</div>
            </div>
          </div>
          <div className="mt-5 space-y-4 text-sm leading-6 text-neutral-300">
            <p>
              This mockup positions your product as a live-ops intelligence platform rather than a fully autonomous AI manager.
            </p>
            <p>
              The dashboard communicates measurable business value, while the workshop page shows how teams explore templates, guided workflows, and AI-supported decisions.
            </p>
            <p>
              That combination makes the product feel more credible for studios that want AI assistance without handing over final control.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState("dashboard");

  return (
    <Shell page={page} setPage={setPage}>
      {page === "dashboard" ? <DashboardPage /> : <WorkshopPage />}
    </Shell>
  );
}
