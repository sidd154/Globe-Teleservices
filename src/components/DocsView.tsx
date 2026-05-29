import { useState } from "react";
import { Terminal, Copy, Check, ArrowRight, Play, ShieldAlert, BadgeInfo, Cpu, BookOpen, Layers } from "lucide-react";

interface DocsViewProps {
  setActiveTab: (tab: string) => void;
  setSandboxPayload: (payload: { country: string; phone: string; message: string; apiType: string }) => void;
}

export function DocsView({ setActiveTab, setSandboxPayload }: DocsViewProps) {
  const [activeCategory, setActiveCategory] = useState("sms");
  const [activeCodeTab, setActiveCodeTab] = useState("curl");
  const [copied, setCopied] = useState(false);

  // Form field variables for the try-now documentation parameters
  const [targetPhone, setTargetPhone] = useState("+919876543210");
  const [senderID, setSenderID] = useState("GTSTEL");
  const [smsMessage, setSmsMessage] = useState("Your GTS verification pass code is 492015. Confirmed security match.");

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const categories = [
    {
      id: "sms",
      name: "Global A2P SMS API",
      desc: "Distribute bulk transactional text alerts, RCS updates, and verification OTPs globally via standard REST HTTP rules.",
      endpoint: "POST /v1/sms/send",
      params: [
        { name: "to", type: "string", desc: "Destination phone number in absolute E.164 international protocol.", required: true, default: "-" },
        { name: "sender_id", type: "string", desc: "Registered alpha-sender name custom registered with MNOs (max 11 chars).", required: true, default: "GTSPROV" },
        { name: "body", type: "string", desc: "Text contents of the message to terminate. Supports 2-way Unicode mappings.", required: true, default: "-" },
        { name: "route_optimization", type: "boolean", desc: "Dynamically route via direct MNO links rather than wholesale brokers.", required: false, default: "true" }
      ]
    },
    {
      id: "voice",
      name: "Smart Voice Routing SIP API",
      desc: "Initiate wholesale international SIP triggers, manage automated interactive voice loops (IVR), and monitor active channel decibel profiles.",
      endpoint: "POST /v1/voice/dial",
      params: [
        { name: "to", type: "string", desc: "Destination absolute telephone address in E.164 convention.", required: true, default: "-" },
        { name: "from_did", type: "string", desc: "Allocated localized virtual ID mapping to display on terminal display.", required: true, default: "Virtual Number" },
        { name: "audio_stream_url", type: "string", desc: "Target link to host mono WAV or continuous streaming SIP trunk broadcast protocols.", required: true, default: "-" },
        { name: "cl_cli_deliver", type: "boolean", desc: "Secure Direct Calling Line Identification delivery constraints.", required: false, default: "true" }
      ]
    },
    {
      id: "armour",
      name: "Armour Country Gateway API",
      desc: "Perform dynamic header analysis and heuristic checking to pre-emptively blocks SMS spam bots and artificial volume fraud.",
      endpoint: "POST /v1/fraud/shield-check",
      params: [
        { name: "phonenumber", type: "string", desc: "The targeted mobile address query verifying network status.", required: true, default: "-" },
        { name: "traffic_class", type: "string", desc: "Transactional context being probed (OTP, Retail, Marketing, Support).", required: true, default: "OTP" },
        { name: "reputation_threshold", type: "number", desc: "Minimum threshold security filter allowed (0.1 to 1.0).", required: false, default: "0.75" }
      ]
    },
    {
      id: "cloud",
      name: "Cloud Resonate Virtual Number",
      desc: "Enquire on routing status and allocate dedicated localized incoming telephone did networks from 145 countries.",
      endpoint: "GET /v1/cloud/numbers",
      params: [
        { name: "country_code", type: "string", desc: "Standard ISO uppercase country abbreviation filter (e.g. IN, US, GB).", required: true, default: "SG" },
        { name: "capabilities", type: "string", desc: "Sub-channel properties required: voice, sms, or bidirectional.", required: false, default: "bidirectional" }
      ]
    }
  ];

  const activeCategoryData = categories.find((c) => c.id === activeCategory) || categories[0];

  const generateCodeSnippet = (lang: string) => {
    switch (activeCategory) {
      case "sms":
        if (lang === "curl") {
          return `curl -X POST "https://api.globeteleservices.com/v1/sms/send" \\
  -H "Authorization: Bearer gts_pk_live_f00392d4" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "${targetPhone}",
    "sender_id": "${senderID}",
    "body": "${smsMessage}",
    "route_optimization": true
  }'`;
        } else if (lang === "node") {
          return `import { GoogleGenAI } from "@google/genai"; 
// GTS SMPP dispatch protocol sample
import axios from 'axios';

async function sendSms() {
  const payload = {
    to: "${targetPhone}",
    sender_id: "${senderID}",
    body: "${smsMessage}",
    route_optimization: true
  };

  const response = await axios.post(
    'https://api.globeteleservices.com/v1/sms/send', 
    payload,
    { headers: { Authorization: 'Bearer gts_pk_live_f00392d4' } }
  );
  console.log('Transit confirmed ID:', response.data.msg_id);
}`;
        } else {
          return `import requests

url = "https://api.globeteleservices.com/v1/sms/send"
headers = {
    "Authorization": "Bearer gts_pk_live_f00392d4",
    "Content-Type": "application/json"
}
payload = {
    "to": "${targetPhone}",
    "sender_id": "${senderID}",
    "body": "${smsMessage}",
    "route_optimization": True
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())`;
        }
      case "voice":
        if (lang === "curl") {
          return `curl -X POST "https://api.globeteleservices.com/v1/voice/dial" \\
  -H "Authorization: Bearer gts_pk_live_f00392d4" \\
  -d '{
    "to": "${targetPhone}",
    "from_did": "+1415000111",
    "audio_stream_url": "https://cdn.gts.com/streams/welcome.wav"
  }'`;
        } else if (lang === "node") {
          return `import axios from 'axios';

const initiateCall = async () => {
  const res = await axios.post('https://api.globeteleservices.com/v1/voice/dial', {
    to: "${targetPhone}",
    from_did: "+1415000111",
    audio_stream_url: "https://cdn.gts.com/streams/welcome.wav"
  }, {
    headers: { Authorization: "Bearer gts_pk_live_f00392d4" }
  });
  console.log("SIP Call initiated", res.data.call_sid);
}`;
        } else {
          return `import requests
res = requests.post(
    "https://api.globeteleservices.com/v1/voice/dial",
    headers={"Authorization": "Bearer gts_pk_live_f00392d4"},
    json={
        "to": "${targetPhone}",
        "from_did": "+1415000111",
        "audio_stream_url": "https://cdn.gts.com/streams/welcome.wav"
    }
)
print(res.json())`;
        }
      case "armour":
        if (lang === "curl") {
          return `curl -X POST "https://api.globeteleservices.com/v1/fraud/shield-check" \\
  -H "Authorization: Bearer gts_pk_live_f00392d4" \\
  -d '{
    "phonenumber": "${targetPhone}",
    "traffic_class": "OTP",
    "reputation_threshold": 0.75
  }'`;
        } else if (lang === "node") {
          return `import axios from 'axios';

async function checkFraudScore() {
  const result = await axios.post('https://api.globeteleservices.com/v1/fraud/shield-check', {
    phonenumber: "${targetPhone}",
    traffic_class: "OTP"
  }, {
    headers: { Authorization: "Bearer gts_pk_live_f00392d4" }
  });
  console.log("Shield risk rating score:", result.data.threat_level); // "LOW" | "HIGH"
}`;
        } else {
          return `import requests
res = requests.post(
    "https://api.globeteleservices.com/v1/fraud/shield-check",
    headers={"Authorization": "Bearer gts_pk_live_f05b"},
    json={
        "phonenumber": "${targetPhone}",
        "traffic_class": "OTP"
    }
)
print(res.json())`;
        }
      default:
        return `// Fetch cloud numbers
fetch('https://api.globeteleservices.com/v1/cloud/numbers?country_code=SG', {
  headers: { Authorization: "Bearer gts_pk_live_f00392d4" }
}).then(res => res.json()).then(console.log);`;
    }
  };

  const codeSnippetOutput = generateCodeSnippet(activeCodeTab);

  const testInSandbox = () => {
    // Send standard preloaded payload to Sandbox component through state
    setSandboxPayload({
      country: targetPhone.startsWith("+91") ? "+91" : "+1",
      phone: targetPhone.replace(/^\+91|^\+1/, ""),
      message: smsMessage,
      apiType: activeCategory
    });
    // Transit view to Sandbox Tab
    setActiveTab("sandbox");
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left">
      
      {/* Overview Headings */}
      <div className="border-b border-slate-250 dark:border-slate-800 pb-8 mb-8 space-y-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#FE9800]" />
          <span className="text-xs font-mono font-bold tracking-widest text-[#FE9800] uppercase">GTS Developer Integration Guide</span>
        </div>
        <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 dark:text-white">
          Developer API Reference
        </h1>
        <p className="text-sm font-sans text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Embed globally-terminated communications in minutes. Below explore direct REST protocol endpoints andSMPP bind options with accompanying payload parameters and real-time validation triggers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sidebar Category Selectors */}
        <div className="lg:col-span-3 space-y-2">
          <p className="text-xs font-mono font-bold text-slate-400 dark:text-slate-600 tracking-wider uppercase pl-2 mb-3">
            Core Transit APIs
          </p>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`w-full flex flex-col p-4 rounded-xl text-left border transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? "border-[#FE9800] bg-orange-500/[0.04] dark:bg-orange-500/[0.02] shadow-sm"
                  : "border-slate-200 dark:border-slate-850 bg-white dark:bg-[#0B101D] hover:bg-slate-50 dark:hover:bg-slate-800/40"
              }`}
            >
              <span className={`text-xs font-mono font-bold ${activeCategory === cat.id ? "text-[#FE9800]" : "text-slate-400 dark:text-slate-500"}`}>
                {cat.endpoint}
              </span>
              <span className="font-heading font-bold text-sm text-slate-900 dark:text-white mt-1">
                {cat.name}
              </span>
            </button>
          ))}

          <div className="pt-6 border-t border-slate-200 dark:border-slate-850 mt-6 text-xs text-slate-500 space-y-3 pl-2">
            <h5 className="font-bold text-slate-800 dark:text-slate-300 flex items-center gap-1.5 uppercase tracking-wide">
              <Layers className="w-3.5 h-3.5 text-blue-500" />
              Transit Protocols
            </h5>
            <div className="space-y-1">
              <p>SMPP Bind v3.4 (Tx/Rx/TRX)</p>
              <p>REST JSON TLS v1.3 Support</p>
              <p>SIP Trunking v2.0 rport</p>
            </div>
          </div>
        </div>

        {/* Center Guide Parameters Specs Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-[#0B101D] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-2">
              {activeCategoryData.name}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed mb-6">
              {activeCategoryData.desc}
            </p>

            {/* Simulated Live Param Modification */}
            <div className="bg-slate-50 dark:bg-[#121826] border border-slate-200 dark:border-slate-800 p-4 rounded-xl mb-6 text-xs">
              <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-3 uppercase tracking-wider font-mono">
                Interactive Try Params
              </h4>
              <div className="space-y-3">
                <div>
                  <label className="text-slate-500 font-medium">to (Phone Number):</label>
                  <input
                    type="text"
                    value={targetPhone}
                    onChange={(e) => setTargetPhone(e.target.value)}
                    className="w-full mt-1 px-3 py-1.5 bg-white dark:bg-[#0B101D] border border-slate-250 dark:border-slate-850 rounded-lg text-slate-900 dark:text-slate-100 font-mono"
                  />
                </div>
                {activeCategory === "sms" && (
                  <>
                    <div>
                      <label className="text-slate-500 font-medium">sender_id:</label>
                      <input
                        type="text"
                        value={senderID}
                        onChange={(e) => setSenderID(e.target.value)}
                        className="w-full mt-1 px-3 py-1.5 bg-white dark:bg-[#0B101D] border border-slate-250 dark:border-slate-850 rounded-lg text-slate-900 dark:text-slate-100 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-slate-500 font-medium">body:</label>
                      <textarea
                        value={smsMessage}
                        rows={2}
                        onChange={(e) => setSmsMessage(e.target.value)}
                        className="w-full mt-1 px-3 py-1.5 bg-white dark:bg-[#0B101D] border border-slate-250 dark:border-slate-850 rounded-lg text-slate-900 dark:text-slate-100 font-sans resize-none"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Endpoint param specifications list */}
            <h3 className="font-heading font-bold text-sm text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-150 dark:border-slate-800 pb-2 mb-3">
              Request Metadata Schema
            </h3>
            <div className="divide-y divide-slate-150 dark:divide-slate-800">
              {activeCategoryData.params.map((param) => (
                <div key={param.name} className="py-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-200">{param.name}</span>
                    <span className="px-1.5 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono rounded text-[9px] uppercase">{param.type}</span>
                    {param.required && (
                      <span className="text-red-500 font-bold uppercase text-[9px]">Required</span>
                    )}
                  </div>
                  <p className="text-slate-550 dark:text-slate-400 mt-1 leading-normal font-sans">
                    {param.desc}
                  </p>
                  <p className="text-slate-400 mt-0.5 font-mono text-[10px]">Default: {param.default}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Right Code Block Console Column */}
        <div className="lg:col-span-4 space-y-4">
          <div className="sticky top-20 bg-slate-900 text-slate-200 border border-slate-800 rounded-2xl overflow-hidden shadow-xl max-h-[500px] flex flex-col">
            
            {/* Header switches */}
            <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#FE9800]" />
                <span className="text-xs font-mono font-bold tracking-wide text-white">Interactive Terminal Payload</span>
              </div>
              
              <div className="flex gap-1">
                {["curl", "node", "python"].map((tab) => (
                  <button
                    key={tab}
                    id={`doc-code-tab-${tab}`}
                    onClick={() => setActiveCodeTab(tab)}
                    className={`px-2.5 py-1 text-[10px] font-mono rounded-md uppercase transition-all cursor-pointer ${
                      activeCodeTab === tab
                        ? "bg-[#FE9800] text-white font-bold"
                        : "text-slate-400 hover:text-white hover:bg-slate-800/80"
                    }`}
                  >
                    {tab === "node" ? "Node.JS" : tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Display code block preview */}
            <div className="p-4 bg-slate-950 font-mono text-xs text-left text-slate-350 overflow-y-auto grow flex-1 flex flex-col justify-between scrollbar-thin">
              <pre className="whitespace-pre-wrap leading-relaxed select-all">
                <code>{codeSnippetOutput}</code>
              </pre>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/60 pt-4 shrink-0">
                <button
                  id="doc-copy-code-btn"
                  onClick={() => handleCopy(codeSnippetOutput)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-mono font-bold bg-slate-800 hover:bg-slate-705 bg-slate-800 hover:bg-slate-800 border border-slate-700/80 text-white rounded-lg transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "COPIED SNIPPET" : "COPY UTILITY"}</span>
                </button>

                <button
                  id="doc-trigger-test-sandbox-btn"
                  onClick={testInSandbox}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold bg-gradient-to-r from-[#FE9800] to-amber-500 text-white rounded-lg hover:from-amber-600 hover:to-[#FE9800] transition-all cursor-pointer shadow-md shadow-orange-500/10"
                >
                  <Cpu className="w-3.5 h-3.5" />
                  <span>TRY IN SANDBOX</span>
                  <ArrowRight className="w-3 h-3 animate-pulse" />
                </button>
              </div>
            </div>

          </div>

          <div className="p-4 bg-blue-500/5 border border-blue-500/15 rounded-xl space-y-2 text-xs">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <BadgeInfo className="w-4 h-4 text-blue-500" />
              Direct Interconnect Routing SLA
            </h4>
            <p className="text-slate-550 dark:text-slate-400 leading-normal font-sans">
              All REST API triggers are routed locally across GTS point-of-presence fiber loops. SMS deliveries to India, US, UK, and Singapore are completed via MNO links in &lt;1.8 seconds.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
