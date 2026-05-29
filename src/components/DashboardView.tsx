import { useState, useEffect, useRef } from "react";
import { Activity, Play, Pause, Search, RefreshCw, BarChart2, Shield, Radio, ShieldAlert, BadgeHelp, CheckCircle } from "lucide-react";

interface LogPacket {
  id: string;
  time: string;
  type: string; // "SMS" | "VOICE" | "ARMOUR" | "CLOUD"
  destination: string;
  prefix: string;
  route: string;
  latency: string;
  status: "SUCCESS" | "BLOCKED" | "STABLE";
}

export function DashboardView() {
  const [streamActive, setStreamActive] = useState(true);
  const [logFilter, setLogFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Dynamic state values simulating real-time telecom calculations
  const [requestsCount, setRequestsCount] = useState(1424810);
  const [activeTrunks, setActiveTrunks] = useState(578);
  const [deliveryRate, setDeliveryRate] = useState(99.96);
  const [blockedSpam, setBlockedSpam] = useState(12408);

  const [graphDataHovered, setGraphDataHovered] = useState<{ hour: string; value: number } | null>(null);

  // Core set of mock packets to populate the streaming ticker
  const [logs, setLogs] = useState<LogPacket[]>([
    { id: "10", time: "07:34:41", type: "SMS", destination: "Singapore", prefix: "+65", route: "Singtel Premium direct", latency: "42ms", status: "SUCCESS" },
    { id: "9", time: "07:34:28", type: "ARMOUR", destination: "India", prefix: "+91", route: "Heuristic Fraud Blocked", latency: "0ms", status: "BLOCKED" },
    { id: "8", time: "07:34:15", type: "VOICE", destination: "United Kingdom", prefix: "+44", route: "BT SIP trunk standard", latency: "50ms", status: "STABLE" },
    { id: "7", time: "07:33:59", type: "SMS", destination: "United States", prefix: "+1", route: "T-Mobile bulk terminal", latency: "12ms", status: "SUCCESS" },
    { id: "6", time: "07:33:48", type: "SMS", destination: "Germany", prefix: "+49", route: "Vodafone direct peering", latency: "52ms", status: "SUCCESS" },
    { id: "5", time: "07:33:22", type: "ARMOUR", destination: "Indonesia", prefix: "+62", route: "Restricted Spam Threshold", latency: "0ms", status: "BLOCKED" },
    { id: "4", time: "07:33:05", type: "CLOUD", destination: "Australia", prefix: "+61", route: "Telstra Local Switch DID", latency: "85ms", status: "SUCCESS" },
    { id: "3", time: "07:32:51", type: "VOICE", destination: "United Arab Emirates", prefix: "+971", route: "Etisalat direct switch", latency: "78ms", status: "STABLE" },
    { id: "2", time: "07:32:38", type: "SMS", destination: "South Africa", prefix: "+27", route: "MTN A2P route switch", latency: "135ms", status: "SUCCESS" },
    { id: "1", time: "07:32:14", type: "SMS", destination: "Japan", prefix: "+81", route: "SoftBank carrier link", latency: "95ms", status: "SUCCESS" }
  ]);

  // Network logs generator on timer tick
  useEffect(() => {
    if (!streamActive) return;

    const interval = setInterval(() => {
      // Simulate slight numeric jumps
      setRequestsCount((prev) => prev + Math.floor(Math.random() * 4) + 1);
      setBlockedSpam((prev) => prev + (Math.random() > 0.7 ? 1 : 0));
      setActiveTrunks((prev) => Math.max(560, Math.min(600, prev + Math.floor(Math.random() * 3) - 1)));
      setDeliveryRate((prev) => Math.max(99.85, Math.min(99.99, prev + (Math.random() * 0.02 - 0.01))));

      // Add a mock random log entry
      const types = ["SMS", "VOICE", "ARMOUR", "CLOUD"];
      const randType = types[Math.floor(Math.random() * types.length)];
      const sampleDestinations = [
        { dest: "United States", code: "+1", route: "Verizon trunk B", lat: "15ms", isFraud: false },
        { dest: "India", code: "+91", route: "Airtel Premium POP", lat: "88ms", isFraud: false },
        { dest: "Singapore", code: "+65", route: "StarHub Route Switch", lat: "45ms", isFraud: false },
        { dest: "United Kingdom", code: "+44", route: "Vodafone Core Term v2", lat: "55ms", isFraud: false },
        { dest: "Germany", code: "+49", route: "Deutsche Telekom Peer", lat: "51ms", isFraud: false },
        { dest: "Brazil", code: "+55", route: "Vivo direct local", lat: "142ms", isFraud: true },
        { dest: "Indonesia", code: "+62", route: "Telkomsel Direct SSP", lat: "162ms", isFraud: true },
        { dest: "Australia", code: "+61", route: "Optus standard switch", lat: "92ms", isFraud: false }
      ];

      const rDest = sampleDestinations[Math.floor(Math.random() * sampleDestinations.length)];
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];

      const isBlock = randType === "ARMOUR" || (rDest.isFraud && Math.random() > 0.4);
      const logStatus = isBlock ? "BLOCKED" : randType === "VOICE" ? "STABLE" : "SUCCESS";
      const actualRoute = isBlock ? "Heuristic Threat Cancelled" : rDest.route;
      const actualLatency = isBlock ? "0ms" : rDest.lat;

      const newLog: LogPacket = {
        id: Math.random().toString(36).substring(4, 8),
        time: timeStr,
        type: isBlock ? "ARMOUR" : randType,
        destination: rDest.dest,
        prefix: rDest.code,
        route: actualRoute,
        latency: actualLatency,
        status: logStatus
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 49)]); // Keep up to 50 logs in trace history
    }, 2000);

    return () => clearInterval(interval);
  }, [streamActive]);

  // Filter logs via category pill or text search
  const filteredLogs = logs.filter((log) => {
    const matchesCategory = logFilter === "all" || log.type.toLowerCase() === logFilter.toLowerCase();
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch =
      searchQuery === "" ||
      log.destination.toLowerCase().includes(searchLower) ||
      log.route.toLowerCase().includes(searchLower) ||
      log.type.toLowerCase().includes(searchLower) ||
      log.status.toLowerCase().includes(searchLower);

    return matchesCategory && matchesSearch;
  });

  // Custom inline SVG graph points calculation (Hour-by-hour throughput)
  const hourlyThroughput = [
    { hour: "00:00", value: 120 },
    { hour: "02:00", value: 95 },
    { hour: "04:00", value: 110 },
    { hour: "06:00", value: 155 },
    { hour: "08:00", value: 245 },
    { hour: "10:00", value: 380 },
    { hour: "12:00", value: 310 },
    { hour: "14:00", value: 420 },
    { hour: "16:00", value: 450 },
    { hour: "18:00", value: 390 },
    { hour: "20:00", value: 290 },
    { hour: "22:00", value: 190 }
  ];

  // Render linear splines mapping in coordinates space for an absolute 400x120 container
  const minVal = 0;
  const maxVal = 500;
  const width = 500;
  const height = 150;

  const points = hourlyThroughput.map((d, index) => {
    const x = (index / (hourlyThroughput.length - 1)) * width;
    const y = height - ((d.value - minVal) / (maxVal - minVal)) * height;
    return `${x},${y}`;
  }).join(" ");

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left space-y-8">
      
      {/* Dynamic Network Status Indicator bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-emerald-500 uppercase tracking-widest">GTS Global Switching System [LIVE]</span>
          </div>
          <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 dark:text-white mt-1">
            Real-Time Route Telemetry
          </h1>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto text-xs font-mono border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B101D] p-3 rounded-xl shadow-sm">
          <span>GURGAON ROUTER: <span className="text-emerald-500 font-bold">100% OPERATIONAL</span></span>
          <span className="text-slate-350 dark:text-slate-700">|</span>
          <span>LATENCY SENS: <span className="text-[#FE9800] font-bold">&lt;1.8s AVG</span></span>
        </div>
      </div>

      {/* 4 Multi-Metric Dials row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1 */}
        <div className="bg-white dark:bg-[#0B101D] border border-slate-200 dark:border-slate-805 border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 h-full w-1.5 bg-[#FE9800]" />
          <h4 className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Total Telemetry Requests
          </h4>
          <p className="font-heading font-black text-2xl sm:text-3xl text-slate-905 dark:text-slate-100 text-slate-900 mt-2">
            {requestsCount.toLocaleString()}
          </p>
          <span className="inline-flex items-center text-[10px] text-emerald-500 bg-emerald-550/10 dark:bg-emerald-500/10 px-2 py-0.5 mt-2.5 rounded font-bold font-mono">
            +314/SEC LIVE DISPATCH
          </span>
        </div>

        {/* Metric 2 */}
        <div className="bg-white dark:bg-[#0B101D] border border-slate-220 dark:border-slate-800 p-6 rounded-2xl shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 h-full w-1.5 bg-blue-500" />
          <h4 className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Active direct MNO Trunks
          </h4>
          <p className="font-heading font-black text-2xl sm:text-3xl text-[#FE9800] dark:text-[#FE9800] mt-2">
            {activeTrunks} channels
          </p>
          <span className="inline-flex items-center text-[10px] text-blue-500 bg-blue-500/10 px-2 py-0.5 mt-2.5 rounded font-bold font-mono">
            PEERING: STABLE CLI DIRECT
          </span>
        </div>

        {/* Metric 3 */}
        <div className="bg-white dark:bg-[#0B101D] border border-slate-220 dark:border-slate-800 p-6 rounded-2xl shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 h-full w-1.5 bg-[#FE9800]" />
          <h4 className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Average Global Delivery Rate
          </h4>
          <p className="font-heading font-black text-2xl sm:text-3xl text-slate-900 dark:text-slate-100 mt-2">
            {deliveryRate.toFixed(2)}%
          </p>
          <span className="inline-flex items-center text-[10px] text-emerald-500 bg-emerald-500/10 px-2 py-0.5 mt-2.5 rounded font-bold font-mono">
            EXCEEDS Wholesale SLA
          </span>
        </div>

        {/* Metric 4 */}
        <div className="bg-white dark:bg-[#0B101D] border border-slate-220 dark:border-slate-800 p-6 rounded-2xl shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 h-full w-1.5 bg-red-500" />
          <h4 className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
            Blocked SMS Spam attacks
          </h4>
          <p className="font-heading font-black text-2xl sm:text-3xl text-red-500 mt-2">
            {blockedSpam.toLocaleString()} blocked
          </p>
          <span className="inline-flex items-center text-[10px] text-red-500 bg-red-500/10 px-2 py-0.5 mt-2.5 rounded font-bold font-mono uppercase">
            Armour firewall active
          </span>
        </div>

      </div>

      {/* Main Graph Content Panel & World Traffic segments map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Dynamic SPLINE SVG line chart */}
        <div className="lg:col-span-8 bg-white dark:bg-[#0B101D] border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-4 mb-4">
            <div>
              <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-[#FE9800]" />
                Hourly Packet Volume Transit Rate
              </h3>
              <p className="text-slate-400 text-xs font-sans mt-0.5">Calculated total SMS and VOICE data traffic per millisecond</p>
            </div>
            <span className="bg-[#FE9800]/10 text-[#FE9800] border border-[#FE9800]/22 border-[#FE9800]/20 text-[10px] font-mono px-2 py-0.5 rounded">
              UNIT: mln packets/hr
            </span>
          </div>

          {/* SVG canvas representation */}
          <div className="relative pt-4 w-full h-[180px] select-none">
            {/* Horizontal Grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-[10px] text-slate-350 dark:text-slate-700 font-mono">
              <div className="border-b border-dashed border-slate-200 dark:border-slate-800/40 w-full pt-1">450m</div>
              <div className="border-b border-dashed border-slate-200 dark:border-slate-800/40 w-full pt-1">300m</div>
              <div className="border-b border-dashed border-slate-200 dark:border-slate-800/40 w-full pt-1">150m</div>
              <div className="w-full text-slate-400 text-left pt-1">0m</div>
            </div>

            {/* Spline layout paths */}
            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible relative z-10" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chart-glow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FE9800" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#FE9800" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Area path color overlay */}
              <path
                d={`M 0,${height} L 0,${hourlyThroughput[0].value} ${points} L ${width},${height} Z`}
                fill="url(#chart-glow)"
              />

              {/* Smooth linear polyline border line */}
              <path
                d={`M 0,${hourlyThroughput[0].value} ${points}`}
                fill="none"
                stroke="#FE9800"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Interactive Circle hover pins on coordinates */}
              {hourlyThroughput.map((d, index) => {
                const cx = (index / (hourlyThroughput.length - 1)) * width;
                const cy = height - ((d.value - minVal) / (maxVal - minVal)) * height;
                return (
                  <circle
                    key={index}
                    cx={cx}
                    cy={cy}
                    r="4"
                    fill="#FE9800"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    className="cursor-pointer hover:r-[6px] transition-all duration-100"
                    onMouseEnter={() => setGraphDataHovered(d)}
                    onMouseLeave={() => setGraphDataHovered(null)}
                  />
                );
              })}
            </svg>
          </div>

          <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 mt-4 border-t border-slate-100 dark:border-slate-800/80 pt-4">
            {hourlyThroughput.map((d) => (
              <span key={d.hour}>{d.hour}</span>
            ))}
          </div>

          {/* Interactive Tooltip Output overlay on hover */}
          {graphDataHovered && (
            <div className="bg-slate-900 text-white font-mono text-xs px-3 py-1.5 rounded-lg border border-slate-800 shadow-md flex items-center gap-1.5 mt-2 transition-all self-center">
              <span className="text-orange-400">{graphDataHovered.hour}</span>
              <span>- Volume Rate:</span>
              <span className="font-bold text-white">{graphDataHovered.value}M packets</span>
            </div>
          )}
        </div>

        {/* Global Traffic Segment ratings by Continent */}
        <div className="lg:col-span-4 bg-white dark:bg-[#0B101D] border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-5 text-left flex flex-col justify-between">
          <div>
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-500" />
              Direct Route Capacity Specs
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Direct fiber interlink ratios connected by billing zones</p>
          </div>

          <div className="space-y-4">
            
            {/* Segment 1 */}
            <div>
              <div className="flex justify-between text-xs font-mono font-bold mb-1.5">
                <span>ASIA PACIFIC (APAC)</span>
                <span className="text-[#FE9800]">99.98% SLA</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-[#FE9800] rounded-full" style={{ width: "95%" }} />
              </div>
            </div>

            {/* Segment 2 */}
            <div>
              <div className="flex justify-between text-xs font-mono font-bold mb-1.5">
                <span>EUROPE PEERING</span>
                <span className="text-blue-500">99.96% SLA</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: "88%" }} />
              </div>
            </div>

            {/* Segment 3 */}
            <div>
              <div className="flex justify-between text-xs font-mono font-bold mb-1.5">
                <span>MIDDLE EAST / GULF</span>
                <span className="text-[#FE9800]">99.94% SLA</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-[#FE9800] rounded-full" style={{ width: "79%" }} />
              </div>
            </div>

            {/* Segment 4 */}
            <div>
              <div className="flex justify-between text-xs font-mono font-bold mb-1.5">
                <span>AFRICA BOUND OVER</span>
                <span className="text-blue-500">99.81% SLA</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: "65%" }} />
              </div>
            </div>

          </div>

          <div className="bg-orange-500/[0.04] p-3 rounded-xl text-[11px] leading-relaxed text-slate-500 border border-orange-500/10 dark:border-orange-500/5 mt-3">
            <span className="font-bold text-[#FE9800]">✓ Smart Self-Healing Routing:</span> Automated backup fibers reroute traffic in &lt;100ms when standard gateways signal route latency jumps exceeding 180ms.
          </div>
        </div>

      </div>

      {/* Real-time Ticker Logging terminal */}
      <div className="bg-white dark:bg-[#0B101D] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm text-left">
        
        {/* Log header and category filters mapping */}
        <div className="bg-slate-50 dark:bg-[#0F1626] border-b border-slate-200 dark:border-slate-800/80 px-6 py-4 flex flex-col md:flex-row items-baseline md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-4.5 h-4.5 text-[#FE9800]" />
              Transit logs packet capture Terminal
            </h3>
            <p className="text-slate-400 text-xs font-sans">Diagnostic payload traces mapped across global carrier ports</p>
          </div>

          <div className="flex items-center gap-2 self-stretch md:self-auto uppercase">
            {/* Stream Active controls toggle */}
            <button
              id="analytics-stream-toggle-btn"
              onClick={() => setStreamActive(!streamActive)}
              className={`p-2.5 rounded-lg border text-xs font-bold font-mono transition-all flex items-center gap-1.5 cursor-pointer ${
                streamActive
                  ? "bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500/20"
                  : "bg-[#FE9800]/10 border-[#FE9800]/20 text-[#FE9800] hover:bg-[#FE9800]/20"
              }`}
            >
              {streamActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{streamActive ? "PAUSE FEED" : "PLAY STREAM"}</span>
            </button>
          </div>
        </div>

        {/* Diagnostic Search and Pills Category Filter row */}
        <div className="border-b border-slate-150 dark:border-slate-800/60 px-6 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#0B101D]">
          
          {/* Pills selectors */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All Logs" },
              { id: "sms", label: "A2P SMS" },
              { id: "voice", label: "SIP Voice" },
              { id: "armour", label: "Spam Block" },
              { id: "cloud", label: "Cloud Virtual" }
            ].map((pill) => (
              <button
                key={pill.id}
                id={`analytics-pill-filter-${pill.id}`}
                onClick={() => setLogFilter(pill.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  logFilter === pill.id
                    ? "bg-slate-900 dark:bg-[#FE9800] text-white font-bold"
                    : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          {/* Search bar inside logger */}
          <div className="relative w-full sm:max-w-xs shrink-0 flex items-center">
            <input
              type="text"
              placeholder="Search by destination / status..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-1.5 pl-8 bg-slate-50 dark:bg-[#121826] text-xs placeholder-slate-400 border border-slate-205 dark:border-slate-800 rounded-lg focus:outline-[#FE9800]"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5" />
          </div>

        </div>

        {/* Live capture streaming display board */}
        <div className="overflow-x-auto">
          <table className="w-full table-auto text-xs text-left font-mono">
            <thead className="bg-slate-50 dark:bg-[#0F1626]/40 border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="px-6 py-3">Timestamp</th>
                <th className="px-6 py-3">API Type</th>
                <th className="px-6 py-3">Destination</th>
                <th className="px-6 py-3">Prefix</th>
                <th className="px-6 py-3">Wholesale Route</th>
                <th className="px-6 py-3 text-center">Latency</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/10 transition-colors">
                    <td className="px-6 py-3.5 whitespace-nowrap text-slate-400">
                      {log.time}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                        log.type === "SMS"
                          ? "bg-orange-500/10 text-orange-500"
                          : log.type === "VOICE"
                          ? "bg-blue-500/10 text-blue-500"
                          : log.type === "ARMOUR"
                          ? "bg-red-500/10 text-red-500"
                          : "bg-purple-500/10 text-purple-500"
                      }`}>
                        {log.type}
                      </span>
                    </td>
                    <td className="px-6 py-3.5 font-bold whitespace-nowrap text-slate-900 dark:text-slate-100">
                      {log.destination}
                    </td>
                    <td className="px-6 py-3.5 whitespace-nowrap text-slate-450 dark:text-slate-500">
                      {log.prefix}
                    </td>
                    <td className="px-6 py-3.5 truncate max-w-[150px] md:max-w-[220px]">
                      {log.route}
                    </td>
                    <td className="px-6 py-3.5 text-center font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap">
                      {log.latency}
                    </td>
                    <td className="px-6 py-3.5 text-right whitespace-nowrap">
                      <span className={`inline-flex items-center gap-1.5 font-bold ${
                        log.status === "SUCCESS"
                          ? "text-emerald-500"
                          : log.status === "BLOCKED"
                          ? "text-red-500"
                          : "text-blue-500"
                      }`}>
                        {log.status === "SUCCESS" && <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />}
                        {log.status === "BLOCKED" && <ShieldAlert className="w-3.5 h-3.5 text-red-500" />}
                        {log.status === "STABLE" && <Radio className="w-3.5 h-3.5 text-blue-500 animate-pulse" />}
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-400 font-sans">
                    No packet matches found for filter request "{searchQuery || logFilter}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div className="bg-slate-50 dark:bg-[#0F1626]/20 px-6 py-3 text-center border-t border-slate-200 dark:border-slate-800 text-[10px] uppercase text-slate-400">
          Showing up to 50 active telemetry traces • Port link status: SECURE TLS 1.3 ENABLED
        </div>

      </div>

    </div>
  );
}
