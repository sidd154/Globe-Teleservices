import { useState, useEffect, FormEvent } from "react";
import { ArrowRight, ShieldCheck, Zap, Server, PhoneCall, MessageSquare, Terminal, RefreshCw, Layers, CheckCircle, Mail, MapPin, Globe, Check } from "lucide-react";

interface LandingViewProps {
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
}

export function LandingView({ setActiveTab, isDarkMode }: LandingViewProps) {
  // Banner slide
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [
    {
      title: "Self-Healing Smart Voice Networks",
      subtitle: "International Voice Routes",
      desc: "Connect instantly across direct interconnections with ILD carriers in 65+ countries. Automatic voice route translation, dynamic route self-healing, and perfect CLI delivery guarantees 99.9% answer rates.",
      actionText: "Integrate SIP Voice",
      hrefTab: "docs",
      imgPlaceholder: "Voice API",
      color: "from-blue-600 via-[#FE9850] to-[#FE9800]",
      badge: "Smart Carrier Gateway"
    },
    {
      title: "Scalable SMPP-First SMS API Gateway",
      subtitle: "A2P OTP & Retail Messaging",
      desc: "Monetize SMS streams and protect privacy. Dispatch high-volume global A2P notifications, transactional alarms, and lightning-fast smart authentication OTP verification via SMPP v3.4 or HTTPS.",
      actionText: "Try Sandbox SMS",
      hrefTab: "sandbox",
      imgPlaceholder: "A2P Messaging",
      color: "from-orange-500 via-amber-500 to-yellow-400",
      badge: "High Throughput SMPP Node"
    },
    {
      title: "Armour Country Gateway Security",
      subtitle: "Complete Telco Fraud Shielding",
      desc: "Eradicate SMS OTP premium routing scams, SIM swap fraud, and robocall loops. Proactively analyze telco headers and packet telemetry in real time to filter spam with advanced AI heuristics.",
      actionText: "Explore Fraud Logs",
      hrefTab: "dashboard",
      imgPlaceholder: "Armour Shield",
      color: "from-[#FE9800] via-red-500 to-blue-600",
      badge: "Enterprise Security Core"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  // Network Nodes details for interactive map
  const [selectedNode, setSelectedNode] = useState<{
    id: string;
    name: string;
    type: string;
    latency: string;
    throughput: string;
    mnoPartners: number;
    status: string;
  } | null>({
    id: "sg",
    name: "Singapore Core Hub (APAC)",
    type: "Tier-1 Datacenter Node",
    latency: "42ms",
    throughput: "2.4B messages/day",
    mnoPartners: 12,
    status: "OPTIMAL"
  });

  const networkNodes = [
    { id: "us", name: "Seattle Datacenter Node", x: "15%", y: "30%", type: "Edge Hub", latency: "12ms (Local)", throughput: "1.2B pkts/day", mnoPartners: 8, status: "OPTIMAL" },
    { id: "br", name: "São Paulo Direct Gateway", x: "32%", y: "72%", type: "Telco Interconnect Point", latency: "140ms", throughput: "450M msgs/day", mnoPartners: 4, status: "STABLE" },
    { id: "gb", name: "London Carrier Center", x: "47%", y: "24%", type: "Core Transit Gateway", latency: "48ms", throughput: "2.1B pkts/day", mnoPartners: 15, status: "OPTIMAL" },
    { id: "de", name: "Frankfurt Peering Switch", x: "51%", y: "21%", type: "Edge Pop Switch", latency: "52ms", throughput: "1.8B msgs/day", mnoPartners: 11, status: "OPTIMAL" },
    { id: "ae", name: "Dubai Point of Presence (PoP)", x: "61%", y: "38%", type: "Carrier Transit Point", latency: "78ms", throughput: "950M msgs/day", mnoPartners: 6, status: "OPTIMAL" },
    { id: "za", name: "Johannesburg Edge Node", x: "53%", y: "68%", type: "African Gateway Hub", latency: "135ms", throughput: "620M msgs/day", mnoPartners: 5, status: "ONLINE" },
    { id: "in", name: "Gurgaon HQ & Techlabs Switch", x: "71%", y: "41%", type: "GTS Central Routing Switch", latency: "90ms (HQ Core)", throughput: "4.8B pkts/day", mnoPartners: 22, status: "CRITICAL CORE OPERATIONAL" },
    { id: "sg", name: "Singapore Core Hub (APAC)", x: "77%", y: "56%", type: "Tier-1 Datacenter Node", latency: "42ms", throughput: "2.4B messages/day", mnoPartners: 12, status: "OPTIMAL" },
    { id: "jp", name: "Tokyo Peering Exchange", x: "86%", y: "33%", type: "Asia Transit Switch", latency: "95ms", throughput: "880M msgs/day", mnoPartners: 7, status: "OPTIMAL" },
    { id: "au", name: "Sydney Carrier Multiplexer", x: "89%", y: "76%", type: "Oceania Interconnect Pop", latency: "85ms", throughput: "750M msgs/day", mnoPartners: 5, status: "STABLE" }
  ];

  // Contact form submission
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formCountry, setFormCountry] = useState("+91");
  const [formPhone, setFormPhone] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formConsent, setFormConsent] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formConsent) {
      alert("Please read and consent to personal data treatment.");
      return;
    }
    setFormStatus("submitting");
    setTimeout(() => {
      setFormStatus("success");
      setFormName("");
      setFormEmail("");
      setFormPhone("");
      setFormMessage("");
      setTimeout(() => setFormStatus("idle"), 5000);
    }, 1500);
  };

  const partnerLogos = [
    "Twilio", "Maxis", "Telkomsel", "Movicel", "Vonage", "Etisalat", "Messagebird", "Infobip", "Orange", "Airtel", "MTN", "Singtel", "Telstra", "Telefonica", "Onatel", "Tigo", "TM"
  ];

  return (
    <div className="w-full text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* 2. Banner-Slider Carousel Hero */}
      <section className="relative overflow-hidden bg-slate-50 dark:bg-[#070A12] py-20 lg:py-24 border-b border-slate-200 dark:border-slate-850">
        <div className="absolute inset-0 opacity-40 dark:opacity-60 pointer-events-none">
          {/* Neon atmospheric grid lines or ambient aura */}
          <div className="absolute top-10 left-1/4 w-96 h-96 bg-orange-500/10 dark:bg-[#FE9800]/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-600/5 rounded-full blur-3xl animate-pulse duration-1000" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Slide Text Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold tracking-wider uppercase rounded-full text-[#FE9800] bg-orange-500/10 border border-[#FE9800]/25">
                <Zap className="w-3 h-3 text-[#FE9800]" />
                {slides[activeSlide].badge}
              </span>
              
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-none text-slate-900 dark:text-white">
                {slides[activeSlide].title}
              </h1>
              
              <p className="font-sans text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                {slides[activeSlide].desc}
              </p>

              {/* Navigation Tabs triggers / Indicators inside hero */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <button
                  id="hero-cta-button"
                  onClick={() => setActiveTab(slides[activeSlide].hrefTab)}
                  className="px-6 py-3.5 rounded-xl text-sm font-semibold tracking-wide text-white bg-gradient-to-r from-[#FE9800] to-amber-500 hover:from-amber-600 hover:to-[#FE9800] transition-all shadow-lg shadow-orange-500/20 flex items-center gap-2 cursor-pointer"
                >
                  <span>{slides[activeSlide].actionText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  id="hero-sandbox-integration-btn"
                  onClick={() => setActiveTab("docs")}
                  className="px-6 py-3.5 rounded-xl text-sm font-semibold tracking-wide border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B101D] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                >
                  Developer quick start
                </button>
              </div>

              {/* Multi-slide carousel indicator bar */}
              <div className="flex items-center gap-3 pt-6">
                {slides.map((slide, idx) => (
                  <button
                    key={idx}
                    id={`hero-slide-indicator-${idx}`}
                    onClick={() => setActiveSlide(idx)}
                    className="flex flex-col items-start text-left cursor-pointer group"
                    title={`Go to slide ${idx + 1}`}
                  >
                    <div className="w-16 h-1 rounded-full bg-slate-200 dark:bg-slate-800 relative overflow-hidden mb-1">
                      <div
                        className={`absolute inset-y-0 left-0 bg-[#FE9800] transition-all duration-300 ${
                          activeSlide === idx ? "w-full" : "w-0"
                        }`}
                      />
                    </div>
                    <span className={`text-[11px] font-mono tracking-wider ${activeSlide === idx ? "text-[#FE9800] font-bold" : "text-slate-400 dark:text-slate-600"}`}>
                      0{idx + 1}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Visual Showcase Container */}
            <div className="lg:col-span-5 relative">
              <div className="p-1 bg-gradient-to-r from-[#FE9800] to-blue-500 rounded-2xl shadow-2xl overflow-hidden shadow-slate-900/10 dark:shadow-[#000000]/50">
                <div className="bg-white dark:bg-[#0B101D] p-6 rounded-[14px]">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 dark:text-slate-500">
                      GTS_CORE_SWITCH
                    </span>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs text-slate-500 font-mono">
                      <span>ORIGINATION</span>
                      <span className="text-emerald-500">LIVE SMPP PEER</span>
                    </div>

                    <div className="bg-slate-50 dark:bg-[#121826] p-4 rounded-xl space-y-2 border border-slate-150 dark:border-slate-800">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-orange-500/15 flex items-center justify-center text-orange-500 text-xs font-bold font-mono">
                          API
                        </div>
                        <div className="text-left">
                          <p className="text-xs font-bold dark:text-slate-200">Globe Teleservices REST/SMPP Node</p>
                          <p className="text-[10px] text-slate-400">auth_token: gts_pk_live_********</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center my-1 text-slate-400">
                      <div className="h-6 w-0.5 border-r-2 border-dashed border-slate-300 dark:border-slate-700" />
                    </div>

                    <div className="bg-slate-50 dark:bg-[#121826] p-4 rounded-xl border border-slate-150 dark:border-slate-800 relative overflow-hidden">
                      <div className="absolute right-0 top-0 h-full w-2 bg-gradient-to-l from-[#FE9800] to-transparent shrink-0" />
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/15 flex items-center justify-center text-blue-500 text-xs font-bold font-mono">
                          CLI
                        </div>
                        <div className="text-left">
                          <p className="text-xs font-semibold dark:text-slate-200">Dynamic Gateway Matcher</p>
                          <p className="text-[10px] text-orange-500">Direct Route: Singapore Hub (APAC) Connected</p>
                        </div>
                        <span className="ml-auto bg-green-500/10 text-green-500 text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold">
                          99.99% PR
                        </span>
                      </div>
                    </div>

                    {/* Simulation logs loop */}
                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                        <span className="text-slate-400">Active Channels Terminal</span>
                        <span className="text-[#FE9800]">● {578 + Math.floor(Math.sin(Date.now() / 5000) * 10)} Active Peers</span>
                      </div>
                      <div className="bg-slate-950 p-3.5 rounded-xl font-mono text-[10px] text-emerald-400 space-y-1.5 min-h-[90px] text-left">
                        <p className="text-slate-500">&gt; gts_engine --listen-ports 3000</p>
                        <p><span className="text-[#FE9800]">[V_TRUNK]</span> CLI Verification: Passed via UK Core</p>
                        <p><span className="text-[#FE9800]">[A2P_SMS]</span> Sent code to +9198****** via Direct MNO [SUCCESS]</p>
                        <p><span className="text-red-400 font-bold">[ARMOUR]</span> Blocked Sim-Swap vector on origin block [SECURE]</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Strategic Multi-Metric Counter Banner */}
      <section className="bg-white dark:bg-[#0B0F19] py-12 border-b border-slate-200 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-150 dark:divide-slate-800">
            
            <div className="pt-4 lg:pt-0">
              <p className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#FE9800] tracking-tight">
                578+
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-1 uppercase tracking-wider font-mono">
                MNO Interconnects
              </p>
            </div>
            
            <div className="pt-4 lg:pt-0">
              <p className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-blue-600 dark:text-blue-500 tracking-tight">
                145+
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-1 uppercase tracking-wider font-mono">
                Countries Served
              </p>
            </div>
            
            <div className="pt-4 lg:pt-0">
              <p className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#FE9800] tracking-tight">
                82+
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-1 uppercase tracking-wider font-mono">
                Direct MNO Partners
              </p>
            </div>
            
            <div className="pt-4 lg:pt-0">
              <p className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-blue-600 dark:text-blue-500 tracking-tight">
                4B+
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 mt-1 uppercase tracking-wider font-mono">
                Subscriber Reach
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Structured Solutions Feature Cards */}
      <section id="solutions-section" className="py-20 bg-slate-50 dark:bg-[#070A12] border-b border-slate-200 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#FE9800] font-mono text-xs font-bold tracking-widest uppercase">
              CARRIER GRADE COMMS INFRSTRCTRE
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-slate-900 dark:text-white">
              Direct Interconnects. Superior Voice and Messaging.
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
              Dating back to our foundation, Globe Teleservices has engineered reliable hardware pipelines with Tier-1 carriers worldwide to skip unreliable open-routing meshes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Voice API Card */}
            <div className="group bg-white dark:bg-[#0B101D] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-[#FE9800] hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <PhoneCall className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2">
                Carrier Voice Routing
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Achieve outstanding MOS scores and call clarity. Access premium global routes, seamless SIP pipelines, and localized numbering profiles.
              </p>
              <button onClick={() => setActiveTab("docs")} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FE9800] hover:text-amber-600">
                <span>API DEFINITION</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Messaging API Card */}
            <div className="group bg-white dark:bg-[#0B101D] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2">
                Global A2P Messaging
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                High bulk delivery of transactional messages, rich RCS, and instantaneous OTP verification. SMPP integration and fast fallback triggers.
              </p>
              <button onClick={() => setActiveTab("sandbox")} className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-blue-600">
                <span>SIMULATE SMS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Armour Fraud Card */}
            <div className="group bg-white dark:bg-[#0B101D] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-[#FE9800] hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2">
                Armour Country Firewall
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Shield mobile operator gateways from unsolicited messaging spam attacks, premium destination scams, and malicious automated SIM queries.
              </p>
              <button onClick={() => setActiveTab("dashboard")} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FE9800] hover:text-amber-600">
                <span>MONITOR THREATS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Cloud Resonate Card */}
            <div className="group bg-white dark:bg-[#0B101D] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Server className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2">
                Virtual Cloud Connect
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-4">
                Map virtual DID and toll-free numbers across existing PTSN networks to localized clouds instantly. Retain conversion metrics on local lines.
              </p>
              <button onClick={() => setActiveTab("pricing")} className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 hover:text-blue-600">
                <span>CALCULATE COST</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Interactive Global Network Presence (World Vector Grid Concept) */}
      <section className="py-20 bg-white dark:bg-[#0B0F19] overflow-hidden border-b border-slate-200 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Map Info Box */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <span className="text-blue-600 dark:text-blue-500 font-mono text-xs font-bold uppercase tracking-wider">
                GTS Edge Point POP
              </span>
              <h2 className="font-heading font-bold text-3xl text-slate-900 dark:text-white">
                Global Presence Map
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Click on the active point-of-presence markers upon the world grid to view local transit speed protocols, linked MNO carriers, and diagnostic volumes.
              </p>

              {/* Selected Node Panel */}
              {selectedNode ? (
                <div id="interactive-map-node-display" className="p-5 rounded-2xl border border-slate-250 dark:border-slate-800 bg-slate-50 dark:bg-[#0F1626] space-y-3 shadow-sm transition-all">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded-full font-bold">
                      {selectedNode.status}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">POP_ID: NULL_NODE_{selectedNode.id.toUpperCase()}</span>
                  </div>
                  <h4 className="font-heading font-bold text-base text-slate-900 dark:text-white flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#FE9800]" />
                    {selectedNode.name}
                  </h4>
                  <ul className="space-y-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                    <li><span className="text-slate-400 dark:text-slate-500">Node Type:</span> {selectedNode.type}</li>
                    <li><span className="text-slate-400 dark:text-slate-500">Median Routing Latency:</span> <span className="text-[#FE9800] font-bold">{selectedNode.latency}</span></li>
                    <li><span className="text-slate-400 dark:text-slate-500">Traffic Throughput:</span> {selectedNode.throughput}</li>
                    <li><span className="text-slate-400 dark:text-slate-500">Connected Operators:</span> {selectedNode.mnoPartners} direct MNO</li>
                  </ul>
                </div>
              ) : (
                <div className="p-6 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-sm text-slate-400 font-mono">
                  Select a live coordinate marker to execute trace diagnostics...
                </div>
              )}
            </div>

            {/* Simulated Vector World Map Area */}
            <div className="lg:col-span-8 relative">
              <div className="relative aspect-[16/9] w-full rounded-2xl bg-slate-100 dark:bg-[#0B101D] border border-slate-200 dark:border-slate-800/80 overflow-hidden shadow-inner flex items-center justify-center">
                
                {/* Visual Dotted World Grid Map Representation */}
                <svg className="absolute inset-0 w-full h-full opacity-20 dark:opacity-10 stroke-slate-500 dark:stroke-slate-400" strokeWidth="0.5" fill="none">
                  <defs>
                    <pattern id="grid-pattern" width="16" height="16" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1" fill="currentColor" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-pattern)" />
                </svg>

                {/* Conceptual stylized continent shapes */}
                <div className="absolute inset-0 select-none opacity-15 dark:opacity-20 pointer-events-none flex items-center justify-center p-4">
                  <div className="text-[120px] font-black text-slate-400 tracking-tighter opacity-10 font-heading select-none rotate-3">
                    GTS NETWORK
                  </div>
                </div>

                {/* Live Connected Nodes Mapping Coordinates */}
                {networkNodes.map((node) => {
                  const isSelected = selectedNode?.id === node.id;
                  return (
                    <button
                      key={node.id}
                      id={`map-marker-${node.id}`}
                      onClick={() => setSelectedNode(node)}
                      className="absolute group z-10 cursor-pointer -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                      style={{ left: node.x, top: node.y }}
                      title={node.name}
                    >
                      {/* Interactive ping circle */}
                      <span className="relative flex h-5 w-5 items-center justify-center">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          isSelected ? "bg-[#FE9800]" : "bg-blue-400 group-hover:bg-[#FE9800]"
                        }`} />
                        <span className={`relative inline-flex rounded-full h-3.5 w-3.5 border border-white dark:border-[#0B0F19] shadow ${
                          isSelected ? "bg-[#FE9800]" : "bg-blue-500 group-hover:bg-[#FE9800]"
                        }`} />
                      </span>

                      {/* Floating hover name label tooltips */}
                      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-all bg-slate-900 border border-slate-850 text-white font-mono text-[10px] whitespace-nowrap px-2 py-1 rounded-md mb-1 z-30">
                        {node.name}
                      </span>
                    </button>
                  );
                })}

                {/* Background Link Line representation */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20 dark:opacity-30">
                  {/* Connect USA-London-Dubai-Gurgaon-Singapore-Sydney */}
                  <path
                    d="M 15 30 Q 31 27 47 24 T 61 38 T 71 41 T 77 56 T 89 76"
                    fill="none"
                    stroke="#FE9800"
                    strokeWidth="1.5"
                    strokeDasharray="4,4"
                    pathLength="100"
                    className="animate-dash"
                  />
                  {/* Connect Tokyo-Singapore-SouthAfrica-Brazil */}
                  <path
                    d="M 86 33 Q 81.5 44.5 77 56 T 53 68 T 32 72"
                    fill="none"
                    stroke="#0D6EFD"
                    strokeWidth="1.2"
                    strokeDasharray="2,5"
                  />
                </svg>

                <div className="absolute bottom-3 left-4 text-[10px] font-mono text-slate-400">
                  [Click node for telemetry link parameters]
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Infinite Partner Logos Marquee Banner */}
      <section className="bg-slate-50 dark:bg-[#070A12] py-14 overflow-hidden border-b border-slate-205 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-8 font-bold">
            Direct Interconnect Partners Across the Globe
          </p>

          <div className="relative w-full overflow-hidden flex flex-nowrap gap-8 py-2">
            {/* Double item list to generate seamless infinity marquee */}
            <div className="flex shrink-0 animate-marquee items-center justify-around gap-12 min-w-full text-sm font-bold tracking-tight text-slate-400 dark:text-slate-600">
              {partnerLogos.map((logo, i) => (
                <div key={i} className="flex items-center gap-1.5 grayscale opacity-50 dark:opacity-30 hover:grayscale-0 hover:opacity-100 transition-all cursor-crosshair">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FE9800]" />
                  <span className="font-heading font-black text-lg tracking-tight uppercase">{logo}</span>
                </div>
              ))}
            </div>
            <div className="flex shrink-0 aria-hidden:true animate-marquee items-center justify-around gap-12 min-w-full text-sm font-bold tracking-tight text-slate-400 dark:text-slate-600">
              {partnerLogos.map((logo, i) => (
                <div key={`dup-${i}`} className="flex items-center gap-1.5 grayscale opacity-50 dark:opacity-30 hover:grayscale-0 hover:opacity-100 transition-all cursor-crosshair">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FE9800]" />
                  <span className="font-heading font-black text-lg tracking-tight uppercase">{logo}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Blog and Events Press Column */}
      <section className="py-20 bg-white dark:bg-[#0B0F19] border-b border-slate-200 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-16 gap-4">
            <div>
              <span className="text-[#FE9800] font-mono text-xs font-bold uppercase tracking-wider block mb-2">
                NEWS & EVENT HORIZONS
              </span>
              <h2 className="font-heading font-black text-3xl text-slate-900 dark:text-white">
                Check (GTS) Up to Lately
              </h2>
            </div>
            <p className="text-slate-500 max-w-md text-sm leading-relaxed">
              Read direct reporting covering global mobile messaging regulations, threat defense protocols, and upcoming operator gatherings.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Cards 1: Events */}
            <div className="bg-slate-50 dark:bg-[#0B101D] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden group">
              <div className="aspect-[16/10] bg-slate-300 dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-700 font-bold relative overflow-hidden text-center p-4">
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/10 to-transparent" />
                <span className="text-sm font-heading tracking-wide uppercase font-bold text-[#FE9800]">Global Operator Summit 2026</span>
              </div>
              <div className="p-6 text-left">
                <span className="text-[10px] font-mono text-[#FE9800] bg-orange-500/10 px-2 py-0.5 rounded-full font-bold">CONFERENCE</span>
                <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white mt-3 mb-2">
                  Meet Us at ITW Barcelona
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Our wholesale engineering teams will participate in the International Telecoms Week (ITW). Stop by Booth 410 to secure direct point-of-presence interconnect arrangements.
                </p>
              </div>
            </div>

            {/* Cards 2: Blogs */}
            <div className="bg-slate-50 dark:bg-[#0B101D] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden group">
              <div className="aspect-[16/10] bg-slate-300 dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-700 font-bold relative overflow-hidden text-center p-4">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent" />
                <span className="text-sm font-heading tracking-wide uppercase font-bold text-blue-500">A2P Security Research</span>
              </div>
              <div className="p-6 text-left">
                <span className="text-[10px] font-mono text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded-full font-bold">TECH BRIEF</span>
                <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white mt-3 mb-2">
                  Eradicating Artificial Inflation of Traffic (AIT)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  A comprehensive overview of security vectors rogue transit brokers exploit to inflate OTP delivery fees, and how Armour firewall rules detect them.
                </p>
              </div>
            </div>

            {/* Cards 3: Newsroom */}
            <div className="bg-slate-50 dark:bg-[#0B101D] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden group">
              <div className="aspect-[16/10] bg-slate-300 dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-700 font-bold relative overflow-hidden text-center p-4">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#FE9800]/10 to-transparent" />
                <span className="text-sm font-heading tracking-wide uppercase font-bold text-amber-500">MNO Partnership Scale</span>
              </div>
              <div className="p-6 text-left">
                <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full font-bold">PRESS RELEASE</span>
                <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white mt-3 mb-2">
                  Direct African Routing expansion
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  We have finalized comprehensive bilateral direct interconnect routing tables across four major Sub-Saharan mobile network operators. Reduced A2P latencies down to &lt;140ms.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. GDPR Get In Touch Enquiries Wizard Form */}
      <section id="contact-form-section" className="py-20 bg-slate-50 dark:bg-[#070A12] border-b border-slate-200 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Descriptive contact detail side */}
            <div className="lg:col-span-5 space-y-6 text-left lg:pr-6">
              <span className="text-[#FE9800] font-mono text-xs font-bold uppercase tracking-wider block">
                INTEGRATION ENQUIRY PORTAL
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 dark:text-white leading-tight">
                Establish Carrier Access Direct Table Links Today
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Connect with an expert wholesale operations account director to execute SMPP bind setups, retrieve localized pricing quotes, or inspect automated voice trunks.
              </p>

              <div className="space-y-4 pt-4 text-xs font-mono">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-slate-450 uppercase font-semibold">Technical Support Endpoint</p>
                    <p className="text-slate-700 dark:text-slate-300 font-bold">noc@globeteleservices.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-slate-450 uppercase font-semibold">Main Corporate Switch (HQ)</p>
                    <p className="text-slate-700 dark:text-slate-300 font-bold">GTS Techlabs, Phase-V Gurugram, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Submissions Card Form */}
            <div className="lg:col-span-7">
              <div className="bg-white dark:bg-[#0B101D] p-8 sm:p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-900/5">
                
                {formStatus === "success" ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-500 mx-auto flex items-center justify-center">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white">
                      Transmission Confirmed
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                      Your interconnect query was dispatched to the routing NOC terminal. An operations account manager will contact your carrier address shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-5 text-left">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5Col">
                        <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="Your operational name"
                          className="w-full px-4 py-3 bg-slate-55 bg-slate-50 dark:bg-[#121826] text-slate-900 dark:text-slate-100 placeholder-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FE9800]"
                        />
                      </div>

                      <div className="space-y-1.5Col">
                        <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider">
                          Workspace Email
                        </label>
                        <input
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-[#121826] text-slate-900 dark:text-slate-100 placeholder-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FE9800]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider block">
                        Direct Phone Number
                      </label>
                      <div className="flex gap-2">
                        <select
                          value={formCountry}
                          onChange={(e) => setFormCountry(e.target.value)}
                          className="px-3 bg-slate-50 dark:bg-[#121826] border border-slate-200 dark:border-slate-800 rounded-xl text-xs sm:text-sm text-slate-700 dark:text-slate-350 focus:outline-[#FE9800] dark:focus:outline-[#FE9800]"
                        >
                          <option value="+91">India (+91)</option>
                          <option value="+1">United States (+1)</option>
                          <option value="+44">United Kingdom (+44)</option>
                          <option value="+65">Singapore (+65)</option>
                          <option value="+61">Australia (+61)</option>
                          <option value="+49">Germany (+49)</option>
                          <option value="+971">UAE (+971)</option>
                          <option value="+27">South Africa (+27)</option>
                        </select>
                        <input
                          type="tel"
                          required
                          placeholder="98765 43210"
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 dark:bg-[#121826] text-slate-900 dark:text-slate-100 placeholder-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FE9800]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400 tracking-wider">
                        Enquiry Specifications
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={formMessage}
                        onChange={(e) => setFormMessage(e.target.value)}
                        placeholder="Detail volume estimates, destination country requests, or technical interconnect parameters here..."
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-[#121826] text-slate-900 dark:text-slate-100 placeholder-slate-400 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FE9800] resize-none"
                      />
                    </div>

                    {/* GDPR check consent checkbox */}
                    <div className="flex items-start gap-3 pt-1">
                      <div className="flex items-center h-5">
                        <input
                          id="consent-check"
                          type="checkbox"
                          checked={formConsent}
                          onChange={(e) => setFormConsent(e.target.checked)}
                          className="h-4 w-4 rounded border-slate-300 dark:border-slate-800 text-[#FE9800] focus:ring-[#FE9800]"
                        />
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 leading-tight">
                        <label htmlFor="consent-check" className="cursor-pointer">
                          I consent to the collection, secure transit, and processing of my business details by GTS NOC operators as per the privacy code directive guidelines.
                        </label>
                      </div>
                    </div>

                    <button
                      type="submit"
                      id="contact-form-submit-btn"
                      disabled={formStatus === "submitting"}
                      className="w-full py-3.5 px-6 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-[#FE9800] dark:hover:bg-amber-600 transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-2"
                    >
                      {formStatus === "submitting" ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin text-white" />
                          <span>Routing query to switch terminal...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Interconnect Request</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
