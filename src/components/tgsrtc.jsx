import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart as RBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  Bus,
  LineChart as LineChartIcon,
  Play,
  Save,
  Download,
  Settings,
  AlertTriangle,
  Building,
  Clock,
  TrendingUp,
  RefreshCw,
  Calendar,
  GitBranch,
  BarChart2,
} from "lucide-react";

/*******************************************************
 * TGSRTC – Interactive Wireframe (React + Tailwind)
 * NOTE: This version removes TypeScript annotations and
 * uses lightweight in-file UI primitives to avoid module errors.
 *******************************************************/

/********************** UI PRIMITIVES ************************/
const Card = ({ className = "", children }) => (
  <div className={`bg-white/70 dark:bg-zinc-900/60 backdrop-blur rounded-2xl border border-zinc-200/60 dark:border-zinc-800 ${className}`}>{children}</div>
);
const CardHeader = ({ className = "", children }) => (
  <div className={`px-4 pt-4 ${className}`}>{children}</div>
);
const CardContent = ({ className = "", children }) => (
  <div className={`px-4 pb-4 ${className}`}>{children}</div>
);
const CardTitle = ({ className = "", children }) => (
  <h3 className={`text-lg font-semibold ${className}`}>{children}</h3>
);

const Button = ({ variant = "default", size = "md", className = "", children, ...props }) => {
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100",
    ghost: "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100",
  };
  const sizes = { sm: "h-8 px-3 text-sm", md: "h-10 px-4", lg: "h-12 px-6 text-lg" };
  return (
    <button className={`inline-flex items-center rounded-xl gap-2 transition ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {children}
    </button>
  );
};

const Input = (props) => (
  <input {...props} className={`w-full h-10 px-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${props.className || ""}`} />
);
const Label = ({ children }) => <label className="text-sm text-zinc-600 dark:text-zinc-300">{children}</label>;
const Separator = () => <div className="h-px w-full bg-zinc-200 dark:bg-zinc-800 my-2"/>;

const Switch = ({ checked, onCheckedChange }) => (
  <label className="relative inline-flex items-center cursor-pointer">
    <input type="checkbox" className="sr-only peer" checked={checked} onChange={(e)=>onCheckedChange(e.target.checked)} />
    <div className="w-10 h-6 bg-zinc-300 peer-checked:bg-blue-600 rounded-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:h-5 after:w-5 after:rounded-full after:transition-all peer-checked:after:translate-x-4"/>
  </label>
);

const Badge = ({ children, variant = "default" }) => (
  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${variant === "destructive" ? "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-100" : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100"}`}>{children}</span>
);

// Minimal Tabs
const Tabs = ({ value, onValueChange, children }) => <div data-tabs-value={value} data-tabs-onchange={onValueChange}>{children}</div>;
const TabsList = ({ className = "", children }) => (
  <div className={`flex gap-2 ${className}`}>{children}</div>
);
const TabsTrigger = ({ value, children, current, onClick }) => (
  <button onClick={() => onClick(value)} className={`px-3 h-9 rounded-xl border text-sm ${current === value ? "bg-blue-600 text-white border-blue-600" : "border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"}`}>{children}</button>
);
const TabsContent = ({ value, current, children }) => (current === value ? <div className="mt-4">{children}</div> : null);

// Minimal Select
const Select = ({ value, onValueChange, children }) => <select value={value} onChange={(e)=>onValueChange(e.target.value)} className="w-full h-10 rounded-xl border px-3 bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700" >{children}</select>;
const SelectItem = ({ value, children }) => <option value={value}>{children}</option>;

/********************** MOCK DATA ************************/
const routes = [
  { id: "WGL-UPL", name: "Warangal → Uppal" },
  { id: "HYD-SRD", name: "Hyderabad → Sircilla" },
  { id: "KMM-HYD", name: "Khammam → Hyderabad" },
];

const hourlyDemand = [
  { hour: "05:00", paid: 120, mahalaxmi: 30 },
  { hour: "06:00", paid: 200, mahalaxmi: 80 },
  { hour: "07:00", paid: 350, mahalaxmi: 150 },
  { hour: "08:00", paid: 420, mahalaxmi: 190 },
  { hour: "09:00", paid: 280, mahalaxmi: 120 },
];

const products = [
  { id: "EXP", label: "Express" },
  { id: "PV", label: "Palle Velugu" },
  { id: "DLX", label: "Deluxe" },
  { id: "SL", label: "Super Luxury" },
  { id: "RAJ", label: "Rajdhani" },
];

const depots = ["WGL-1", "WGL-2", "Bhupalpally", "Yadagirigutta"];

const kpis = [
  { label: "Occupancy Rate", value: "74%", icon: TrendingUp },
  { label: "Avg Wait", value: "9.5 min", icon: Clock },
  { label: "Revenue Δ", value: "+₹2.3L", icon: LineChartIcon },
  { label: "Trips Operated", value: "312", icon: Bus },
];

/********************** HELPERS ************************/
function numberFmt(n, decimals = 1) {
  return Number(n).toFixed(decimals);
}

function toMinutes(hhmm) {
  const [h, m] = hhmm.split(":" ).map(Number);
  return h * 60 + m;
}
function fromMinutes(mins) {
  const h = Math.floor(mins / 60) % 24;
  const m = Math.floor(mins % 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/********************** SCENARIO ENGINE ************************/
function runScenarioEngine(input) {
  const baseOR = 0.72;
  const baseWait = 11.0;
  const windowSpanHrs = Math.max(1, (toMinutes(input.windowEnd) - toMinutes(input.windowStart)) / 60);

  let targetOR = baseOR;
  let targetWait = baseWait;
  if (input.objective === "increase_or") targetOR = Math.min(0.92, baseOR * (1 + input.targetPct / 100));
  else if (input.objective === "decrease_wait") targetWait = Math.max(6, baseWait * (1 - input.targetPct / 100));

  const addedTrips = Math.max(1, Math.round(windowSpanHrs * (input.targetPct / 4)));
  const reducedElsewhere = Math.round(addedTrips / 2);

  const startMin = toMinutes(input.windowStart);
  const addTimes = Array.from({ length: addedTrips }, (_, i) => fromMinutes(startMin + 30 * i));

  const projectedOR = input.objective === "increase_or" ? targetOR : Math.max(0.68, baseOR - 0.01 * reducedElsewhere);
  const projectedWait = input.objective === "decrease_wait" ? targetWait : Math.max(7.5, baseWait - 0.3 * addedTrips);

  const merges = [
    { joinPoint: "Hanmakonda", time: addTimes[Math.min(1, addTimes.length - 1)] || input.windowStart, headwayNote: "Maintain 6–8 min headway post-merge", depots: ["WGL-1", "WGL-2"] },
  ];

  return {
    addedTrips: depots.slice(0, 2).map((d, i) => ({ depot: d, times: addTimes.filter((_, idx) => idx % 2 === i % 2) })),
    reducedTrips: reducedElsewhere > 0 ? [{ depot: "Off-peak bands", count: reducedElsewhere }] : [],
    retimings: [{ depot: depots[0], from: "10:30", to: "10:40" }],
    merges,
    projections: {
      orFrom: baseOR,
      orTo: projectedOR,
      waitFrom: baseWait,
      waitTo: projectedWait,
      revenueDelta: Math.round(addedTrips * 1500 - reducedElsewhere * 900),
    },
    feasibility: {
      minFrequenciesOK: true,
      depotCapsOK: input.constraints.depotCaps,
      mahalaxmiPolicyOK: input.constraints.mahalaxmiApplicable,
    },
  };
}

/********************** REUSABLE CHARTS ************************/
function DemandChart({ data = hourlyDemand }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <RBarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="hour" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="paid" name="Paid" radius={[6, 6, 0, 0]} />
        <Bar dataKey="mahalaxmi" name="Mahalaxmi" radius={[6, 6, 0, 0]} />
      </RBarChart>
    </ResponsiveContainer>
  );
}

/********************** SCREENS ************************/
function KpiCard({ label, value, icon: Icon, delta }) {
  return (
    <Card className="shadow-sm">
      <CardContent className="p-4 flex items-center gap-3">
        <div className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-800"><Icon className="h-5 w-5" /></div>
        <div>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">{label}</div>
          <div className="text-2xl font-semibold leading-tight">{value}</div>
          {delta && <div className="text-xs text-zinc-500 dark:text-zinc-400">{delta}</div>}
        </div>
      </CardContent>
    </Card>
  );
}

function QuickActions() {
  return (
    <Card>
      <CardHeader className="pb-2"><CardTitle className="text-base">Quick Actions</CardTitle></CardHeader>
      <CardContent className="grid gap-2">
        <Button className="justify-start" size="sm"><Play className="mr-2 h-4 w-4"/>Generate Trip Plan</Button>
        <Button variant="secondary" className="justify-start" size="sm"><GitBranch className="mr-2 h-4 w-4"/>Open Scenario</Button>
        <Button variant="secondary" className="justify-start" size="sm"><Download className="mr-2 h-4 w-4"/>Export Controller Sheet</Button>
        <Button variant="ghost" className="justify-start" size="sm"><RefreshCw className="mr-2 h-4 w-4"/>Refresh Feeds</Button>
      </CardContent>
    </Card>
  );
}

function Dashboard() {
  const [activeOption, setActiveOption] = useState("ticket");

  const ticketTypeData = [
    { hour: "05:00", regular: 40, concessional: 20 },
    { hour: "06:00", regular: 80, concessional: 40 },
    { hour: "07:00", regular: 160, concessional: 90 },
    { hour: "08:00", regular: 200, concessional: 120 },
    { hour: "09:00", regular: 150, concessional: 100 },
    { hour: "10:00", regular: 110, concessional: 70 },
    { hour: "11:00", regular: 90, concessional: 60 },
  ];

  const serviceTypeData = [
    { hour: "05:00", express: 30, deluxe: 15 },
    { hour: "06:00", express: 70, deluxe: 30 },
    { hour: "07:00", express: 140, deluxe: 80 },
    { hour: "08:00", express: 190, deluxe: 110 },
    { hour: "09:00", express: 170, deluxe: 90 },
    { hour: "10:00", express: 120, deluxe: 60 },
    { hour: "11:00", express: 100, deluxe: 50 },
  ];

  const chartData = activeOption === "ticket" ? ticketTypeData : serviceTypeData;

  const kpis = [
    { label: "Active Fleet", value: "1286", color: "from-green-400 to-green-500" },
    { label: "Avg Wait Time", value: "6.4 min", color: "from-yellow-400 to-yellow-500" },
    { label: "Tickets Today", value: "348920", color: "from-blue-400 to-blue-500" },
    { label: "Fraud Alerts", value: "12", color: "from-red-400 to-red-500" },
    { label: "Congestion", value: "18%", color: "from-purple-400 to-purple-500" },
  ];

  return (
    <div className="grid grid-cols-12 gap-5 p-6 bg-gray-100 min-h-screen">
      {/* Main Content */}
      <div className="col-span-9 space-y-5">
        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {kpis.map((kpi, idx) => (
            <Card
              key={idx}
              className={`rounded-xl shadow-md p-5 flex flex-col items-center justify-center bg-gradient-to-r ${kpi.color} text-white`}
            >
              <p className="text-2xl font-bold">{kpi.value}</p>
              <p className="mt-1 text-sm">{kpi.label}</p>
            </Card>
          ))}
        </div>

        {/* Hourly Demand Split */}
        <Card className="rounded-xl shadow-md bg-white">
          <CardHeader className="flex justify-between items-center p-4 border-b border-gray-200">
            <CardTitle className="text-lg font-bold text-gray-900">Hourly Demand Split</CardTitle>
            <div className="flex gap-2">
              <Button
                variant={activeOption === "ticket" ? "default" : "secondary"}
                size="sm"
                className={activeOption === "ticket" ? "bg-blue-500 text-white hover:bg-blue-600" : ""}
                onClick={() => setActiveOption("ticket")}
              >
                Ticket Type
              </Button>
              <Button
                variant={activeOption === "service" ? "default" : "secondary"}
                size="sm"
                className={activeOption === "service" ? "bg-purple-500 text-white hover:bg-purple-600" : ""}
                onClick={() => setActiveOption("service")}
              >
                Service Type
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <ResponsiveContainer width="100%" height={250}>
              <RBarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="hour" tick={{ fontSize: 12, fill: "#6b7280" }} />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
                <Tooltip contentStyle={{ borderRadius: 12, backgroundColor: "#fff", border: "none", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }} />
                <Legend />
                {activeOption === "ticket" ? (
                  <>
                    <Bar dataKey="regular" name="Regular" fill="#2563eb" radius={[4,4,0,0]} />
                    <Bar dataKey="concessional" name="Concessional" fill="#10b981" radius={[4,4,0,0]} />
                  </>
                ) : (
                  <>
                    <Bar dataKey="express" name="Express" fill="#f59e0b" radius={[4,4,0,0]} />
                    <Bar dataKey="deluxe" name="Deluxe" fill="#ef4444" radius={[4,4,0,0]} />
                  </>
                )}
              </RBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Alerts & Category Mix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Alerts */}
          <Card className="rounded-xl shadow-md overflow-hidden bg-white">
            <CardHeader className="pb-2 bg-amber-100 text-amber-800">
              <CardTitle className="text-sm font-semibold tracking-wide">Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm pt-3">
              <div className="flex items-center gap-2 text-amber-600">
                <AlertTriangle className="h-4 w-4" /> Overcrowding 07:30–08:30 on WGL-UPL (EXP)
              </div>
              <div className="flex items-center gap-2 text-rose-600">
                <AlertTriangle className="h-4 w-4" /> Depot WGL-2 near capacity 07:00–09:00
              </div>
              <div className="flex items-center gap-2 text-emerald-700">
                <AlertTriangle className="h-4 w-4 rotate-180" /> Slack band 10:30–12:00 (reassign trips)
              </div>
            </CardContent>
          </Card>

          {/* Category Mix */}
          <Card className="rounded-xl shadow-md overflow-hidden bg-white">
            <CardHeader className="pb-2 bg-emerald-100 text-emerald-800">
              <CardTitle className="text-sm font-semibold tracking-wide">Category Mix</CardTitle>
            </CardHeader>
            <CardContent className="p-4">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    dataKey="value"
                    data={[
                      { name: "Express", value: 48 },
                      { name: "Palle Velugu", value: 34 },
                      { name: "Deluxe", value: 10 },
                      { name: "SL/Raj", value: 8 },
                    ]}
                    cx="50%"
                    cy="50%"
                    outerRadius={70}
                    label
                  >
                    {["#3b82f6", "#10b981", "#e0ae57ff", "#db5454ff"].map((c, i) => (
                      <Cell key={i} fill={c} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: 12, backgroundColor: "#fff", border: "none", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="col-span-3 space-y-4">
        <QuickActions />
        <Card className="rounded-xl shadow-md overflow-hidden bg-white">
          <CardHeader className="pb-2 bg-purple-100 text-purple-800">
            <CardTitle className="text-sm font-semibold tracking-wide">Today</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm pt-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-purple-600" /> Rolling horizon refresh at 04:00
            </div>
            <div className="flex items-center gap-2">
              <Building className="h-4 w-4 text-purple-600" /> Nodal review 15:00 @ HO
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function RouteStudio() {
  const [routeId, setRouteId] = useState(routes[0].id);
  const [productId, setProductId] = useState(products[0].id);
  return (
    <div className="grid grid-cols-12 gap-5">
      {/* Left Filters */}
      <div className="col-span-3 space-y-5">
        <Card className="border border-blue-200 shadow-md rounded-xl">
          <CardHeader className="pb-2 bg-gradient-to-r from-blue-600 to-indigo-500 text-white rounded-t-xl">
            <CardTitle className="text-sm font-semibold tracking-wide">
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div>
              <Label className="text-xs font-medium text-gray-700">Route</Label>
              <Select value={routeId} onValueChange={setRouteId}>
                {routes.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.name}
                  </SelectItem>
                ))}
              </Select>
            </div>
            <div>
              <Label className="text-xs font-medium text-gray-700">Product</Label>
              <Select value={productId} onValueChange={setProductId}>
                {products.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.label}
                  </SelectItem>
                ))}
              </Select>
            </div>
            <div className="flex items-center justify-between">
              <Label className="text-xs font-medium text-gray-700">
                Pre/Post Dec-2023 Overlay
              </Label>
              <Switch
                checked={true}
                onCheckedChange={() => {}}
                className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-green-400 data-[state=checked]:to-emerald-500"
              />
            </div>
            <Button className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:opacity-90 rounded-lg shadow-md transition">
              <BarChart2 className="h-4 w-4 mr-2" /> Analyze
            </Button>
          </CardContent>
        </Card>

        <Card className="border border-emerald-200 shadow-md rounded-xl">
          <CardHeader className="pb-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-t-xl">
            <CardTitle className="text-sm font-semibold tracking-wide">
              Outcome Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm space-y-2 pt-3">
            <div>
              Projected OR: <b className="text-emerald-600">76%</b>
            </div>
            <div>
              End-to-end share: <b className="text-indigo-600">64%</b> · Partial:{" "}
              <b className="text-pink-600">36%</b>
            </div>
            <div>
              Avg wait impact: <b className="text-rose-600">-1.2 min</b>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Graphs */}
      <div className="col-span-9 space-y-5">
        <Card className="border border-purple-200 shadow-md rounded-xl">
          <CardHeader className="pb-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-xl">
            <CardTitle className="text-sm font-semibold tracking-wide">
              Demand (Paid vs Mahalaxmi)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* ⛔ Graph unchanged */}
            <DemandChart />
          </CardContent>
        </Card>

        <Card className="border border-cyan-200 shadow-md rounded-xl">
          <CardHeader className="pb-2 bg-gradient-to-r from-cyan-500 to-sky-500 text-white rounded-t-xl">
            <CardTitle className="text-sm font-semibold tracking-wide">
              Schedule (Gantt sketch)
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* ⛔ Graph unchanged */}
            <div className="grid grid-cols-12 gap-2 text-xs text-gray-500 font-medium">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className="text-center">
                  {String(6 + i).padStart(2, "0")}:00
                </div>
              ))}
            </div>
            <div className="mt-3 space-y-3">
              {depots.slice(0, 3).map((d) => (
                <div
                  key={d}
                  className="relative h-8 rounded-lg bg-gray-100 overflow-hidden"
                >
                  {/* ⛔ Original bars untouched */}
                  <div className="absolute left-[10%] top-1/2 -translate-y-1/2 h-6 w-2/12 rounded bg-emerald-500/70" />
                  <div className="absolute left-[35%] top-1/2 -translate-y-1/2 h-6 w-2/12 rounded bg-sky-500/70" />
                  <div className="absolute left-[60%] top-1/2 -translate-y-1/2 h-6 w-2/12 rounded bg-indigo-500/70" />
                  <div className="absolute left-2 text-[11px] font-medium text-gray-700 flex items-center">
                    {d}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DailyTripPlanner() {
  const [routeId, setRouteId] = useState(routes[0].id);
  const [day, setDay] = useState("Weekday");
  const [fleet, setFleet] = useState(18);
  const [minFreq, setMinFreq] = useState(true);
  const [plan, setPlan] = useState(null);

  function generatePlan() {
    const rtPerDepot = depots.slice(0, 3).map((d, i) => ({
      depot: d,
      roundTrips: Math.max(3, 5 - i),
    }));
    const timetable = [
      {
        depot: "WGL-1",
        fwd: "07:05, 07:35, 08:05",
        ret: "08:00, 08:30, 09:00",
      },
      {
        depot: "WGL-2",
        fwd: "07:20, 07:50",
        ret: "08:15, 08:45",
      },
    ];
    setPlan({ rtPerDepot, timetable });
  }

  return (
    <div className="grid grid-cols-12 gap-5">
      {/* Left Sidebar */}
      <div className="col-span-3 space-y-5">
        {/* Planner Inputs */}
        <Card className="rounded-xl border border-blue-200 shadow-md overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-blue-600 to-indigo-500 text-white">
            <CardTitle className="text-sm font-semibold tracking-wide">
              Planner Inputs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-3">
            <div>
              <Label className="text-sm font-medium">Route</Label>
              <Select value={routeId} onValueChange={setRouteId}>
                {routes.map((r) => (
                  <SelectItem key={r.id} value={r.id}>
                    {r.name}
                  </SelectItem>
                ))}
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium">Day</Label>
              <Select value={day} onValueChange={setDay}>
                <SelectItem value="Weekday">Weekday</SelectItem>
                <SelectItem value="Weekend">Weekend</SelectItem>
              </Select>
            </div>

            <div>
              <Label className="text-sm font-medium">
                Fleet availability (buses)
              </Label>
              <Input
                type="number"
                value={fleet}
                onChange={(e) => setFleet(Number(e.target.value))}
                className="rounded-lg border-gray-300"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium">
                Respect min frequencies
              </Label>
              <Switch checked={minFreq} onCheckedChange={setMinFreq} />
            </div>

            <Button
              onClick={generatePlan}
              className="w-full rounded-lg shadow bg-gradient-to-r from-blue-600 to-indigo-500 hover:opacity-90 transition"
            >
              <Play className="h-4 w-4 mr-2" /> Generate
            </Button>
          </CardContent>
        </Card>

        {/* Export */}
        <Card className="rounded-xl border border-emerald-200 shadow-md overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
            <CardTitle className="text-sm font-semibold tracking-wide">
              Export
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 pt-3">
            <Button
              variant="secondary"
              size="sm"
              className="w-full rounded-lg flex items-center justify-center gap-2 bg-emerald-100 hover:bg-emerald-200"
            >
              <Download className="h-4 w-4" /> Controller PDF
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="w-full rounded-lg flex items-center justify-center gap-2 bg-emerald-100 hover:bg-emerald-200"
            >
              <Download className="h-4 w-4" /> CSV
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Right Content */}
      <div className="col-span-9 space-y-5">
        {/* Round Trip Counts */}
        <Card className="rounded-xl border border-indigo-200 shadow-md overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
            <CardTitle className="text-sm font-semibold tracking-wide">
              Round-Trip Counts by Depot
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3">
            {!plan ? (
              <div className="text-sm text-zinc-500">
                Run the planner to see allocations.
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {plan.rtPerDepot.map((r) => (
                  <Card
                    key={r.depot}
                    className="rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition"
                  >
                    <CardContent className="p-4 text-center">
                      <div className="text-xs text-gray-500">{r.depot}</div>
                      <div className="text-2xl font-bold text-indigo-600">
                        {r.roundTrips}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Timetable */}
        <Card className="rounded-xl border border-pink-200 shadow-md overflow-hidden">
          <CardHeader className="pb-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white">
            <CardTitle className="text-sm font-semibold tracking-wide">
              Timetabled Departures
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3">
            {!plan ? (
              <div className="text-sm text-zinc-500">No plan yet.</div>
            ) : (
              <div className="space-y-3 text-sm">
                {plan.timetable.map((t, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border p-3 shadow-sm bg-white hover:bg-gray-50 transition"
                  >
                    <div className="font-semibold text-pink-600">
                      {t.depot}
                    </div>
                    <div>
                      Forward: <b>{t.fwd}</b>
                    </div>
                    <div>
                      Return: <b>{t.ret}</b>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function MergePlanner() {
  return (
    <div className="grid grid-cols-12 gap-4">
      {/* Map Sketch */}
      <div className="col-span-8">
        <Card className="h-full shadow-md rounded-2xl border border-zinc-200 dark:border-zinc-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-semibold">Map Sketch</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center text-sm text-zinc-500 dark:text-zinc-400">
              Map placeholder – join points (Hanmakonda, Yadagirigutta)
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Sidebar */}
      <div className="col-span-4 space-y-4">
        {/* Merge Windows */}
        <Card className="shadow-sm rounded-2xl border border-zinc-200 dark:border-zinc-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">Merge Windows</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-lg border border-zinc-300 dark:border-zinc-700 p-3 bg-zinc-50 dark:bg-zinc-800/40 hover:shadow-sm transition">
              <span className="font-medium text-zinc-700 dark:text-zinc-200">Hanmakonda</span> · 08:20–08:40 · <b>WGL-1/WGL-2</b>
              <div className="text-amber-600 dark:text-amber-400 text-xs mt-1">Maintain 6–8 min headway</div>
            </div>
            <div className="rounded-lg border border-zinc-300 dark:border-zinc-700 p-3 bg-zinc-50 dark:bg-zinc-800/40 hover:shadow-sm transition">
              <span className="font-medium text-zinc-700 dark:text-zinc-200">Yadagirigutta</span> · 08:35 join
              <div className="text-emerald-600 dark:text-emerald-400 text-xs mt-1">Flow to Uppal</div>
            </div>
          </CardContent>
        </Card>

        {/* Controller Notes */}
        <Card className="shadow-sm rounded-2xl border border-zinc-200 dark:border-zinc-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">Controller Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-zinc-600 dark:text-zinc-300">
            <div className="flex items-start gap-2">
              <span className="text-zinc-400">•</span>
              <span>Hold <b>WGL-2</b> by 3 min at Hanmakonda if spacing &lt; 6 min.</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-zinc-400">•</span>
              <span>Prioritize <b>Express</b> merges during <b>07:30–09:00</b>.</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function WhatIfSimulator() {
  const [input, setInput] = useState({
    routeId: routes[0].id,
    productId: products[0].id,
    dow: "Weekday",
    windowStart: "07:00",
    windowEnd: "10:00",
    objective: "increase_or",
    targetPct: 5,
    constraints: { minFrequencies: true, depotCaps: true, mahalaxmiApplicable: true },
  });
  const [result, setResult] = useState(null);

  function run() {
    const r = runScenarioEngine(input);
    setResult(r);
  }

  return (
    <div className="grid grid-cols-12 gap-6 p-4 bg-gradient-to-br from-indigo-50 via-sky-50 to-purple-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-black rounded-xl shadow-lg">
      {/* Left Panel */}
      <div className="col-span-4 space-y-6">
        <Card className="backdrop-blur-xl bg-white/70 dark:bg-zinc-900/70 shadow-xl border border-indigo-200/30">
          <CardHeader className="pb-2 border-b border-indigo-100 dark:border-zinc-700 bg-gradient-to-r from-indigo-500 to-sky-500 text-white rounded-t-xl">
            <CardTitle className="text-base tracking-wide">Scenario Inputs</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <div>
              <Label className="text-sm font-medium">Route</Label>
              <Select value={input.routeId} onValueChange={(v) => setInput({ ...input, routeId: v })}>
                {routes.map(r => <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>)}
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium">Product</Label>
              <Select value={input.productId} onValueChange={(v) => setInput({ ...input, productId: v })}>
                {products.map(p => <SelectItem key={p.id} value={p.id}>{p.label}</SelectItem>)}
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Window Start</Label>
                <Input className="focus:ring-2 focus:ring-indigo-400" value={input.windowStart} onChange={(e) => setInput({ ...input, windowStart: e.target.value })} placeholder="HH:MM" />
              </div>
              <div>
                <Label>Window End</Label>
                <Input className="focus:ring-2 focus:ring-indigo-400" value={input.windowEnd} onChange={(e) => setInput({ ...input, windowEnd: e.target.value })} placeholder="HH:MM" />
              </div>
            </div>
            <div>
              <Label>Objective</Label>
              <Select value={input.objective} onValueChange={(v) => setInput({ ...input, objective: v })}>
                <SelectItem value="increase_or">Increase OR</SelectItem>
                <SelectItem value="decrease_wait">Decrease Wait Time</SelectItem>
              </Select>
            </div>
            <div>
              <Label>Target (%)</Label>
              <Input type="number" className="focus:ring-2 focus:ring-sky-400" value={input.targetPct} onChange={(e) => setInput({ ...input, targetPct: Number(e.target.value) })} />
            </div>
            <Separator />
            <div className="flex items-center justify-between"><Label>Respect min frequencies</Label><Switch checked={input.constraints.minFrequencies} onCheckedChange={(v) => setInput({ ...input, constraints: { ...input.constraints, minFrequencies: !!v } })} /></div>
            <div className="flex items-center justify-between"><Label>Enforce depot caps</Label><Switch checked={input.constraints.depotCaps} onCheckedChange={(v) => setInput({ ...input, constraints: { ...input.constraints, depotCaps: !!v } })} /></div>
            <div className="flex items-center justify-between"><Label>Mahalaxmi applicable</Label><Switch checked={input.constraints.mahalaxmiApplicable} onCheckedChange={(v) => setInput({ ...input, constraints: { ...input.constraints, mahalaxmiApplicable: !!v } })} /></div>
            <Button onClick={run} className="w-full bg-gradient-to-r from-indigo-500 to-sky-500 hover:scale-[1.02] transition-transform"><Play className="h-4 w-4 mr-1"/>Run Scenario</Button>
          </CardContent>
        </Card>

        <Card className="backdrop-blur-xl bg-white/70 dark:bg-zinc-900/70 shadow-lg border border-sky-200/30">
          <CardHeader className="pb-2 border-b border-sky-100 dark:border-zinc-700 bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-t-xl">
            <CardTitle className="text-base">Actions</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 pt-3">
            <Button variant="secondary" className="justify-start hover:bg-indigo-100 dark:hover:bg-zinc-800"><Save className="mr-2 h-4 w-4"/>Save Scenario</Button>
            <Button variant="secondary" className="justify-start hover:bg-sky-100 dark:hover:bg-zinc-800"><GitBranch className="mr-2 h-4 w-4"/>Apply to Daily Trip Plan</Button>
            <Button variant="ghost" className="justify-start hover:bg-zinc-100 dark:hover:bg-zinc-800"><Download className="mr-2 h-4 w-4"/>Export Summary</Button>
          </CardContent>
        </Card>
      </div>

      {/* Right Panel */}
      <div className="col-span-8 space-y-6">
        <Card className="backdrop-blur-xl bg-white/70 dark:bg-zinc-900/70 shadow-lg border border-purple-200/30">
          <CardHeader className="pb-2 flex flex-row items-center justify-between border-b border-purple-100 dark:border-zinc-700 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-t-xl">
            <CardTitle>Recommendations</CardTitle>
            <Badge variant="secondary" className="bg-white/20 text-white">{input.dow} · {input.windowStart}–{input.windowEnd}</Badge>
          </CardHeader>
          <CardContent className="pt-4">
            {!result ? (
              <div className="text-sm text-zinc-500 dark:text-zinc-400">Run the scenario to see proposed trip changes.</div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                {/* Left block */}
                <div>
                  <div className="font-medium mb-1">Trip Additions</div>
                  {result.addedTrips.map((a, i) => (
                    <div key={i} className="rounded-md border p-2 mb-2 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-zinc-800 dark:to-zinc-900 shadow-sm hover:shadow-md transition">
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">{a.depot}</div>
                      <div className="font-semibold">{a.times.join(", ")}</div>
                    </div>
                  ))}
                  {result.reducedTrips.length > 0 && (
                    <div className="mt-2">
                      <div className="font-medium mb-1">Reductions / Rebalancing</div>
                      {result.reducedTrips.map((r, i) => (
                        <div key={i} className="rounded-md border p-2 mb-2 bg-gradient-to-r from-rose-50 to-red-50 dark:from-zinc-800 dark:to-zinc-900 shadow-sm">{r.depot}: -{r.count} trips</div>
                      ))}
                    </div>
                  )}
                </div>
                {/* Right block */}
                <div>
                  <div className="font-medium mb-1">Mid-Route Merges</div>
                  {result.merges.map((m, i) => (
                    <div key={i} className="rounded-md border p-2 mb-2 bg-gradient-to-r from-sky-50 to-indigo-50 dark:from-zinc-800 dark:to-zinc-900">
                      <div><b>{m.joinPoint}</b> at <b>{m.time}</b></div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-400">Depots: {m.depots.join(", ")} · {m.headwayNote}</div>
                    </div>
                  ))}
                  <div className="font-medium mb-1 mt-3">Retimings</div>
                  {result.retimings.map((t, i) => (
                    <div key={i} className="rounded-md border p-2 mb-2 bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-zinc-800 dark:to-zinc-900">{t.depot}: {t.from} → <b>{t.to}</b></div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="backdrop-blur-xl bg-white/70 dark:bg-zinc-900/70 shadow-lg border border-indigo-200/30">
          <CardHeader className="pb-2 border-b border-indigo-100 dark:border-zinc-700 bg-gradient-to-r from-indigo-500 to-sky-500 text-white rounded-t-xl">
            <CardTitle>Projected Outcomes</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            {!result ? (
              <div className="text-sm text-zinc-500 dark:text-zinc-400">No results yet.</div>
            ) : (
              <div className="grid grid-cols-12 gap-6 items-center">
                <div className="col-span-6">
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={[
                      { label: "Before", OR: result.projections.orFrom * 100, Wait: result.projections.waitFrom },
                      { label: "After", OR: result.projections.orTo * 100, Wait: result.projections.waitTo },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="label" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="OR" name="OR (%)" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} />
                      <Line yAxisId="right" type="monotone" dataKey="Wait" name="Avg Wait (min)" stroke="#06b6d4" strokeWidth={2} dot={{ r: 4 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="col-span-6 text-sm space-y-2">
                  <div>OR: <b>{numberFmt(result.projections.orFrom * 100, 1)}%</b> → <b>{numberFmt(result.projections.orTo * 100, 1)}%</b></div>
                  <div>Avg Wait: <b>{numberFmt(result.projections.waitFrom, 1)} min</b> → <b>{numberFmt(result.projections.waitTo, 1)} min</b></div>
                  <div>Revenue Δ: <b>₹{result.projections.revenueDelta.toLocaleString()}</b></div>
                  <Separator />
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Feasibility</div>
                  <div>Min frequencies: {result.feasibility.minFrequenciesOK ? <Badge>OK</Badge> : <Badge variant="destructive">Fail</Badge>}</div>
                  <div>Depot caps: {result.feasibility.depotCapsOK ? <Badge>OK</Badge> : <Badge variant="destructive">Fail</Badge>}</div>
                  <div>Mahalaxmi policy: {result.feasibility.mahalaxmiPolicyOK ? <Badge>OK</Badge> : <Badge variant="destructive">Fail</Badge>}</div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function DataQualityHub() {
  return (
    <div className="grid grid-cols-3 gap-6 p-4 bg-gradient-to-br from-emerald-50 via-sky-50 to-indigo-50 dark:from-zinc-900 dark:via-zinc-950 dark:to-black rounded-xl shadow-lg">
      
      {/* Feed Status */}
      <Card className="backdrop-blur-xl bg-white/70 dark:bg-zinc-900/70 shadow-lg border border-emerald-200/30">
        <CardHeader className="pb-2 border-b border-emerald-100 dark:border-zinc-700 bg-gradient-to-r from-emerald-500 to-green-500 text-white rounded-t-xl">
          <CardTitle className="text-base tracking-wide">Feed Status</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-3 pt-3">
          <div className="flex items-center justify-between">
            <span>OPRS</span>
            <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-800 dark:text-emerald-200">On-time</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span>Offline Sales</span>
            <Badge className="bg-sky-100 text-sky-700 dark:bg-sky-800 dark:text-sky-200">+2% adj</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span>Bus Pass</span>
            <Badge className="bg-indigo-100 text-indigo-700 dark:bg-indigo-800 dark:text-indigo-200">OK</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Reconciliation */}
      <Card className="backdrop-blur-xl bg-white/70 dark:bg-zinc-900/70 shadow-lg border border-sky-200/30">
        <CardHeader className="pb-2 border-b border-sky-100 dark:border-zinc-700 bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-t-xl">
          <CardTitle className="text-base tracking-wide">Reconciliation</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-3 pt-3">
          <div className="rounded-md border p-2 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-zinc-800 dark:to-zinc-900 shadow-sm">
            Duplicates fixed: <b>312</b>
          </div>
          <div className="rounded-md border p-2 bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-zinc-800 dark:to-zinc-900 shadow-sm">
            Late records (24h): <b>1.2%</b>
          </div>
          <div className="rounded-md border p-2 bg-gradient-to-r from-indigo-50 to-sky-50 dark:from-zinc-800 dark:to-zinc-900 shadow-sm">
            Pre/Post-Dec overlay: <b>Enabled</b>
          </div>
        </CardContent>
      </Card>

      {/* Confidence */}
      <Card className="backdrop-blur-xl bg-white/70 dark:bg-zinc-900/70 shadow-lg border border-indigo-200/30">
        <CardHeader className="pb-2 border-b border-indigo-100 dark:border-zinc-700 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-t-xl">
          <CardTitle className="text-base tracking-wide">Confidence</CardTitle>
        </CardHeader>
        <CardContent className="pt-3">
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={[{ h: "06", c: 0.82 }, { h: "07", c: 0.78 }, { h: "08", c: 0.74 }, { h: "09", c: 0.80 }]}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="h" />
              <YAxis domain={[0.6, 1]} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="c"
                name="Confidence"
                stroke="#6366f1"
                fill="url(#confidenceGradient)"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
              <defs>
                <linearGradient id="confidenceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.7}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

function ModelOps() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Forecast Accuracy */}
      <Card className="rounded-2xl shadow-md hover:shadow-lg transition-all bg-gradient-to-br from-blue-50 via-white to-blue-100 dark:from-zinc-900 dark:via-zinc-950 dark:to-blue-950 border border-blue-200 dark:border-zinc-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-blue-800 dark:text-blue-200">
            Forecast Accuracy
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart
              data={[
                { w: 1, WAPE: 12 },
                { w: 2, WAPE: 10.5 },
                { w: 3, WAPE: 9.8 },
                { w: 4, WAPE: 10.2 },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.3} />
              <XAxis dataKey="w" tick={{ fontSize: 12 }} />
              <YAxis domain={[8, 14]} tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  borderRadius: "0.5rem",
                  border: "1px solid #ddd",
                }}
              />
              <Line
                type="monotone"
                dataKey="WAPE"
                name="WAPE (%)"
                stroke="#2563eb"
                strokeWidth={2}
                dot={{ r: 4, fill: "#2563eb" }}
                activeDot={{ r: 6, fill: "#1e40af" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Optimizer Health */}
      <Card className="rounded-2xl shadow-md hover:shadow-lg transition-all bg-gradient-to-br from-emerald-50 via-white to-emerald-100 dark:from-zinc-900 dark:via-zinc-950 dark:to-emerald-950 border border-emerald-200 dark:border-zinc-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-emerald-800 dark:text-emerald-200">
            Optimizer Health
          </CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-3">
          <div className="flex justify-between">
            <span>Solve success</span>
            <b className="text-emerald-700 dark:text-emerald-300">96%</b>
          </div>
          <div className="flex justify-between">
            <span>Median solve time</span>
            <b className="text-emerald-700 dark:text-emerald-300">2.8 min</b>
          </div>
          <div className="flex justify-between">
            <span>Common binding</span>
            <b className="text-emerald-700 dark:text-emerald-300">Depot caps</b>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export function Ticketing() {
  const tickets = [
    { id: "102031", route: "R-03", ledger: "Tx Qx1-1", amount: 63 },
    { id: "102032", route: "R-04", ledger: "Tx Qx1-2", amount: 66 },
    { id: "102033", route: "R-05", ledger: "Tx Qx1-3", amount: 69 },
    { id: "102034", route: "R-06", ledger: "Tx Qx1-4", amount: 72 },
    { id: "102035", route: "R-07", ledger: "Tx Qx1-5", amount: 75 },
  ];

  const subscriptionData = [
    { name: "Monthly", value: 60 },
    { name: "Weekly", value: 25 },
    { name: "Pay-as-you-go", value: 15 },
  ];

  const latencyData = [
    { name: "1", latency: 250 },
    { name: "2", latency: 220 },
    { name: "3", latency: 270 },
    { name: "4", latency: 200 },
    { name: "5", latency: 190 },
  ];

  const COLORS = ["#10b981", "#facc15", "#3b82f6"]; // green, yellow, blue

  const kpiColors = [
    "bg-gradient-to-r from-green-400 to-green-500 text-white",
    "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white",
    "bg-gradient-to-r from-blue-400 to-blue-500 text-white",
    "bg-gradient-to-r from-red-400 to-red-500 text-white",
    "bg-gradient-to-r from-purple-400 to-purple-500 text-white",
  ];

  return (
    <div className="space-y-6 p-6 bg-gray-100 min-h-screen">
      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
        {[
          { value: "1286", label: "Active Fleet" },
          { value: "6.4", label: "Avg Wait Time (min)" },
          { value: "348920", label: "Tickets Today" },
          { value: "12", label: "Fraud Alerts" },
          { value: "18%", label: "Congestion" },
        ].map((kpi, idx) => (
          <Card
            key={idx}
            className={`rounded-3xl shadow-lg p-6 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 ${kpiColors[idx]}`}
          >
            <p className="text-3xl md:text-4xl font-extrabold">{kpi.value}</p>
            <p className="text-sm md:text-base mt-1">{kpi.label}</p>
          </Card>
        ))}
      </div>

      {/* Blockchain Ledger */}
      <Card className="rounded-3xl shadow-lg bg-white">
        <CardHeader className="flex justify-between items-center p-4 border-b border-gray-200">
          <CardTitle className="text-lg md:text-xl font-bold text-gray-900">
            Blockchain Ledger — Digital Ticketing
          </CardTitle>
          <div className="flex space-x-2">
            <Button variant="secondary" size="sm" className="bg-blue-500 text-white hover:bg-blue-600">Export</Button>
            <Button variant="default" size="sm" className="bg-gray-200 text-gray-800 hover:bg-gray-300">Configure</Button>
          </div>
        </CardHeader>
        <CardContent className="p-4 space-y-2">
          {tickets.map(ticket => (
            <div
              key={ticket.id}
              className="flex justify-between items-center py-3 px-3 hover:bg-gray-50 rounded-xl transition-colors"
            >
              <div>
                <div className="font-semibold text-gray-900">
                  Ticket #{ticket.id} · Route {ticket.route}
                </div>
                <div className="text-sm text-gray-500 mt-0.5">
                  {ticket.ledger} · Immutable · Validated
                </div>
              </div>
              <div className="font-semibold text-blue-600 text-lg">₹{ticket.amount}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Subscription Mix & Latency */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Subscription Mix */}
        <Card className="rounded-3xl shadow-lg bg-white">
          <CardHeader className="border-b border-gray-200 p-4">
            <CardTitle className="text-lg md:text-xl font-bold text-gray-900">
              Pass/Subscription Mix
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  dataKey="value"
                  data={subscriptionData}
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={{ fill: "#374151", fontSize: 12, fontWeight: 600 }}
                >
                  {subscriptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, backgroundColor: "#fff", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Validation Latency */}
        <Card className="rounded-3xl shadow-lg bg-white">
          <CardHeader className="border-b border-gray-200 p-4">
            <CardTitle className="text-lg md:text-xl font-bold text-gray-900">
              Validation Latency (ms)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={latencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#6b7280' }} />
                <YAxis tick={{ fontSize: 12, fill: '#6b7280' }} />
                <Tooltip contentStyle={{ borderRadius: 12, backgroundColor: "#fff", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }} />
                <Line type="monotone" dataKey="latency" stroke="#f43f5e" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function Predictive() {
  const demandData = [
    { time: "05:00", actual: 1000, predicted: 1200 },
    { time: "07:00", actual: 5000, predicted: 5200 },
    { time: "09:00", actual: 9000, predicted: 8800 },
    { time: "11:00", actual: 6500, predicted: 6700 },
    { time: "15:00", actual: 6000, predicted: 5900 },
    { time: "17:00", actual: 8500, predicted: 8700 },
    { time: "19:00", actual: 9200, predicted: 9400 },
    { time: "21:00", actual: 7000, predicted: 7100 },
  ];

  const maintenanceData = [
    { day: "Mon", alerts: 14 },
    { day: "Tue", alerts: 10 },
    { day: "Wed", alerts: 9 },
    { day: "Thu", alerts: 8 },
    { day: "Fri", alerts: 15 },
    { day: "Sat", alerts: 7 },
    { day: "Sun", alerts: 5 },
  ];

  const kpiColors = [
    "bg-gradient-to-r from-green-400 to-green-500 text-white",
    "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white",
    "bg-gradient-to-r from-blue-400 to-blue-500 text-white",
    "bg-gradient-to-r from-red-400 to-red-500 text-white",
    "bg-gradient-to-r from-purple-400 to-purple-500 text-white",
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen">
      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
        {[
          { value: "1286", label: "Active Fleet" },
          { value: "6.4", label: "Avg Wait Time (min)" },
          { value: "348920", label: "Tickets Today" },
          { value: "12", label: "Fraud Alerts" },
          { value: "18%", label: "Congestion" },
        ].map((kpi, idx) => (
          <Card
            key={idx}
            className={`rounded-3xl shadow-lg p-6 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 ${kpiColors[idx]}`}
          >
            <p className="text-3xl md:text-4xl font-extrabold">{kpi.value}</p>
            <p className="text-sm md:text-base mt-1">{kpi.label}</p>
          </Card>
        ))}
      </div>

      {/* Demand Forecast */}
      <Card className="rounded-3xl shadow-lg bg-white">
        <CardHeader className="border-b border-gray-200 p-4">
          <CardTitle className="text-lg md:text-xl font-bold text-gray-900">
            Demand Forecast (Next 24 Hours)
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={demandData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" tick={{ fontSize: 12, fill: "#6b7280" }} />
              <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
              <Tooltip contentStyle={{ borderRadius: 12, backgroundColor: "#fff", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }} />
              {/* Actual */}
              <Area
                type="monotone"
                dataKey="actual"
                stroke="#2563eb"
                fill="#3b82f6"
                fillOpacity={0.3}
              />
              {/* Predicted */}
              <Area
                type="monotone"
                dataKey="predicted"
                stroke="#60a5fa"
                strokeDasharray="5 5"
                fill="#93c5fd"
                fillOpacity={0.2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Route Optimization */}
        <Card className="rounded-3xl shadow-lg bg-white">
          <CardHeader className="border-b border-gray-200 p-4">
            <CardTitle className="text-lg md:text-xl font-bold text-gray-900">
              Route Optimization Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 p-4">
            {[
              "R-07 → +3 trips 17:00–19:00",
              "R-31 → Short-turn buses 08:00–10:00",
              "R-46 → Express skip 2 stops at peak"
            ].map((route, idx) => (
              <div key={idx} className="flex justify-between items-center">
                <p className="text-gray-700">{route}</p>
                <Button size="sm" className="bg-blue-500 text-white hover:bg-blue-600">Apply</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Predictive Maintenance Alerts */}
        <Card className="rounded-3xl shadow-lg bg-white">
          <CardHeader className="border-b border-gray-200 p-4">
            <CardTitle className="text-lg md:text-xl font-bold text-gray-900">
              Predictive Maintenance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={maintenanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#6b7280" }} />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
                <Tooltip contentStyle={{ borderRadius: 12, backgroundColor: "#fff", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }} />
                <Area type="monotone" dataKey="alerts" stroke="#f43f5e" fill="#fca5a5" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// -------------------- Policy --------------------
export function Policy() {
  const kpis = [
    { label: "Active Fleet", value: "1286" },
    { label: "Avg Wait Time (min)", value: "6.4" },
    { label: "Tickets Today", value: "348920" },
    { label: "Fraud Alerts", value: "12" },
    { label: "Congestion", value: "18%" },
  ];

  const policyData = [
    { metric: "Ridership", value: 90 },
    { metric: "Revenue", value: 75 },
    { metric: "On-time %", value: 85 },
    { metric: "Satisfaction", value: 80 },
  ];

  const subsidyData = [
    { quarter: "Q1", value: 40 },
    { quarter: "Q2", value: 50 },
    { quarter: "Q3", value: 45 },
    { quarter: "Q4", value: 55 },
  ];

  const kpiColors = [
    "bg-gradient-to-r from-green-400 to-green-500 text-white",
    "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white",
    "bg-gradient-to-r from-blue-400 to-blue-500 text-white",
    "bg-gradient-to-r from-red-400 to-red-500 text-white",
    "bg-gradient-to-r from-purple-400 to-purple-500 text-white",
  ];

  return (
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen">
      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
        {kpis.map((kpi, index) => (
          <Card
            key={index}
            className={`rounded-3xl shadow-lg p-6 flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 ${kpiColors[index]}`}
          >
            <p className="text-3xl md:text-4xl font-extrabold">{kpi.value}</p>
            <p className="text-sm md:text-base mt-1">{kpi.label}</p>
          </Card>
        ))}
      </div>

      {/* Policy Simulator */}
      <Card className="rounded-3xl shadow-lg bg-white">
        <CardHeader className="flex justify-between items-center p-4 border-b border-gray-200">
          <CardTitle className="text-lg md:text-xl font-bold text-gray-900">Policy Simulator</CardTitle>
          <div className="flex space-x-2">
            <Button variant="secondary" size="sm" className="bg-blue-500 text-white hover:bg-blue-600">Export</Button>
            <Button variant="default" size="sm" className="bg-gray-200 text-gray-800 hover:bg-gray-300">Configure</Button>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
          {/* Sliders */}
          <div className="space-y-6">
            {[
              { label: "Fare Change (%)", min: -20, max: 20, value: 0 },
              { label: "Fleet Size (+/-)", min: -50, max: 50, value: 0 },
              { label: "Subsidy Allocation (₹ Cr)", min: 0, max: 100, value: 40 }
            ].map((slider, idx) => (
              <div key={idx}>
                <p className="text-sm font-medium mb-2 text-gray-700">{slider.label}</p>
                <input
                  type="range"
                  min={slider.min}
                  max={slider.max}
                  defaultValue={slider.value}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none accent-blue-500"
                />
              </div>
            ))}
          </div>

          {/* Policy Bar Chart */}
          <ResponsiveContainer width="100%" height={250}>
            <RBarChart data={policyData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="metric" tick={{ fontSize: 12, fill: "#6b7280" }} />
              <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
              <Tooltip
                contentStyle={{ borderRadius: 12, backgroundColor: "#fff", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}
              />
              <Bar dataKey="value" fill="#2563eb" radius={[6, 6, 0, 0]} />
            </RBarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Subsidy & Budget Allocation */}
      <Card className="rounded-3xl shadow-lg bg-white">
        <CardHeader className="border-b border-gray-200 p-4">
          <CardTitle className="text-lg md:text-xl font-bold text-gray-900">Subsidy & Budget Allocation</CardTitle>
        </CardHeader>
        <CardContent className="p-4">
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={subsidyData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="quarter" tick={{ fontSize: 12, fill: "#6b7280" }} />
              <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
              <Tooltip
                contentStyle={{ borderRadius: 12, backgroundColor: "#fff", border: "none", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#2563eb"
                fill="url(#colorSubsidy)"
                fillOpacity={0.3}
              />
              <defs>
                <linearGradient id="colorSubsidy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.5}/>
                  <stop offset="100%" stopColor="#93c5fd" stopOpacity={0}/>
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

function ReportsAdmin() {
  return (
    <div className="grid grid-cols-12 gap-6 p-4">
      {/* Left Panel */}
      <div className="col-span-12 lg:col-span-8">
        <Card className="shadow-md rounded-2xl">
          <CardHeader className="pb-3 border-b border-gray-200">
            <CardTitle className="text-lg font-semibold">Before/After Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <RBarChart
                data={[
                  { label: "Before", OR: 72, Wait: 11 },
                  { label: "After", OR: 75.6, Wait: 9.5 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: '#4b5563' }} />
                <YAxis tick={{ fontSize: 12, fill: '#4b5563' }} />
                <Tooltip contentStyle={{ borderRadius: 8, backgroundColor: '#f9fafb' }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="OR" name="OR (%)" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Wait" name="Wait (min)" fill="#10b981" radius={[6, 6, 0, 0]} />
              </RBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Right Panel */}
      <div className="col-span-12 lg:col-span-4 space-y-4">
        {/* Exports */}
        <Card className="shadow-md rounded-2xl">
          <CardHeader className="pb-2 border-b border-gray-200">
            <CardTitle className="text-base font-medium">Exports</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <Button variant="secondary" size="sm" className="flex items-center gap-2">
              <Download className="h-4 w-4" /> Controller Pack (PDF)
            </Button>
            <Button variant="secondary" size="sm" className="flex items-center gap-2">
              <Download className="h-4 w-4" /> Data (CSV)
            </Button>
          </CardContent>
        </Card>

        {/* Policies */}
        <Card className="shadow-md rounded-2xl">
          <CardHeader className="pb-2 border-b border-gray-200">
            <CardTitle className="text-base font-medium">Policies</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Mahalaxmi applicable</span>
              <Switch checked={true} onCheckedChange={() => {}} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Min frequencies</span>
              <Switch checked={true} onCheckedChange={() => {}} />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-700">Depot caps</span>
              <Switch checked={true} onCheckedChange={() => {}} />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function TGSRTCApp() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-0"
    >
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Left: Logo + Title */}
          <div className="flex items-center gap-3">
            <Bus className="h-8 w-8 drop-shadow-md" />
            <h1 className="text-xl font-bold tracking-wide">
              TGSRTC Trip Optimisation
            </h1>
          </div>

          {/* Right: User + actions */}
          <div className="flex items-center gap-3">
            <span className="text-sm opacity-90">
              Welcome, <b>User</b>
            </span>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20 rounded-full transition"
            >
              <Settings className="h-5 w-5" />
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="bg-white text-blue-600 font-semibold hover:bg-gray-100 rounded-full px-5 py-1.5 shadow-md transition"
            >
              <Play className="h-4 w-4 mr-2" />
              Run Rolling Plan
            </Button>
          </div>
        </div>

        {/* Navbar */}
        <nav className="bg-blue-600 px-6 pb-3 overflow-x-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="flex flex-wrap gap-2">
              {[
                ["dashboard", "Dashboard"],
                ["route", "Route & Product Studio"],
                ["planner", "Daily Trip Planner"],
                ["merge", "Merge Planner"],
                ["whatif", "What-If Simulator"],
                ["dq", "Data Quality"],
                ["mops", "Model Ops"],
                ["reports", "Reports & Admin"],
                ["ticketing", "Ticketing"],
                ["predictive", "Predictive"],
                ["policy", "Policy"],
              ].map(([val, label]) => (
                <TabsTrigger
                  key={val}
                  value={val}
                  current={activeTab}
                  onClick={setActiveTab}
                  className="px-5 py-2 rounded-full text-sm font-medium border border-white/30 
                    bg-white/10 text-white backdrop-blur-sm 
                    hover:bg-white/05 transition
                    data-[state=active]:bg-white data-[state=active]:text-blue-700 
                    data-[state=active]:font-semibold data-[state=active]:shadow-md"
                  >
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </nav>
      </header>

      {/* Content */}
      <main className="p-6 bg-gray-50 min-h-[calc(100vh-140px)]">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <TabsContent value="dashboard" current={activeTab}>
            <Dashboard />
          </TabsContent>
          <TabsContent value="route" current={activeTab}>
            <RouteStudio />
          </TabsContent>
          <TabsContent value="planner" current={activeTab}>
            <DailyTripPlanner />
          </TabsContent>
          <TabsContent value="merge" current={activeTab}>
            <MergePlanner />
          </TabsContent>
          <TabsContent value="whatif" current={activeTab}>
            <WhatIfSimulator />
          </TabsContent>
          <TabsContent value="dq" current={activeTab}>
            <DataQualityHub />
          </TabsContent>
          <TabsContent value="mops" current={activeTab}>
            <ModelOps />
          </TabsContent>
          <TabsContent value="reports" current={activeTab}>
            <ReportsAdmin />
          </TabsContent>
          <TabsContent value="ticketing" current={activeTab}>
            <Ticketing />
          </TabsContent>
          <TabsContent value="predictive" current={activeTab}>
            <Predictive />
          </TabsContent>
          <TabsContent value="policy" current={activeTab}>
            <Policy />
          </TabsContent>
        </div>
      </main>
    </motion.div>
  );
}
