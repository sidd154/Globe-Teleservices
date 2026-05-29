import { useState, useEffect } from "react";
import { countriesData } from "../data/countries";
import { Cpu, Send, RefreshCw, Smartphone, Check, HelpCircle, PhoneCall, AlertTriangle, ShieldCheck, MessageSquare, Volume2, ShieldAlert } from "lucide-react";

interface SandboxViewProps {
  preloadedPayload: {
    country: string;
    phone: string;
    message: string;
    apiType: string;
  } | null;
  clearPreloadedPayload: () => void;
}

export function SandboxView({ preloadedPayload, clearPreloadedPayload }: SandboxViewProps) {
  // Config parameters
  const [apiType, setApiType] = useState("sms");
  const [dialingCountry, setDialingCountry] = useState("+91");
  const [targetPhone, setTargetPhone] = useState("9876543210");
  const [smsMessage, setSmsMessage] = useState("Alert: Your OTP is 582410. Verification active for 5 minutes.");
  const [senderName, setSenderName] = useState("GTSTEL");

  // Simulation execution state
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState<"idle" | "sending" | "checking" | "fired" | "complete">("idle");
  const [showSmartphoneNotification, setShowSmartphoneNotification] = useState(false);
  const [smartphoneRing, setSmartphoneRing] = useState(false);
  const [consoleResult, setConsoleResult] = useState<string>("");

  useEffect(() => {
    if (preloadedPayload) {
      setApiType(preloadedPayload.apiType);
      setDialingCountry(preloadedPayload.country);
      setTargetPhone(preloadedPayload.phone);
      if (preloadedPayload.message) {
        setSmsMessage(preloadedPayload.message);
      }
      clearPreloadedPayload();
    }
  }, [preloadedPayload]);

  const activeCountryObj = countriesData.find((c) => c.prefix === dialingCountry) || countriesData[0];

  const triggerSimulation = () => {
    setIsSimulating(true);
    setSimulationStep("sending");
    setShowSmartphoneNotification(false);
    setSmartphoneRing(false);
    setConsoleResult("");

    // Setup sequence timers mimicking carrier hops
    setTimeout(() => {
      setSimulationStep("checking"); // Armour Shield threat heuristic check
      
      setTimeout(() => {
        setSimulationStep("fired"); // Complete delivery
        
        // Target smartphone interaction triggers based on what was selected
        if (apiType === "sms") {
          setShowSmartphoneNotification(true);
        } else if (apiType === "voice") {
          setSmartphoneRing(true);
        } else {
          // Armour spam detection
          setShowSmartphoneNotification(false);
        }

        // Generate high-fidelity response JSON
        const now = new Date();
        const msgId = "gts_msg_" + Math.random().toString(36).substring(3, 11);
        const refId = "ref_hop_" + Math.random().toString(36).substring(4, 9);
        
        let responsePayload = {};
        
        if (apiType === "sms") {
          responsePayload = {
            status: 200,
            statusText: "OK",
            data: {
              sms_id: msgId,
              to: `${dialingCountry}${targetPhone}`,
              sender_id: senderName,
              body: smsMessage,
              delivery_status: "DELIVERED",
              direct_mno_route: `${activeCountryObj.name} Direct Core Bridge`,
              network_mcc_mnc: "404-45",
              latency_ms: activeCountryObj.latency + Math.floor(Math.random() * 8) - 4,
              telco_billing_units: 1,
              carrier_rate_usd: activeCountryObj.smsRate,
              timestamp_utc: now.toISOString()
            }
          };
        } else if (apiType === "voice") {
          responsePayload = {
            status: 200,
            statusText: "OK",
            data: {
              call_sid: "gts_call_" + Math.random().toString(36).substring(3, 11),
              from_did: dialingCountry === "+1" ? "+1415900112" : "+911244501",
              to: `${dialingCountry}${targetPhone}`,
              sip_trunk_established: true,
              ringing_duration_seconds: 3.4,
              cli_verified_delivered: true,
              direct_mno_carrier: `${activeCountryObj.name} Telecom Network`,
              transit_mos_rating: 4.88,
              estimated_channel_cost_usd: activeCountryObj.voiceRate,
              system_timestamp: now.toISOString()
            }
          };
        } else if (apiType === "armour") {
          // Double check if the input appears malicious or spammy
          const isSuspicious = smsMessage.toLowerCase().includes("free") || smsMessage.toLowerCase().includes("win") || smsMessage.toLowerCase().includes("wire") || targetPhone.startsWith("000");
          responsePayload = {
            status: 200,
            statusText: "OK",
            data: {
              shield_query_id: "gts_shld_" + Math.random().toString(36).substring(2, 10),
              target_phone: `${dialingCountry}${targetPhone}`,
              threat_heuristics_matched: isSuspicious ? ["AIT_VOL_BURST", "GREY_ROUTE_MIGRATION"] : [],
              risk_threat_rating: isSuspicious ? "CRITICAL RISK (BLOCKED)" : "LOW (SECURE)",
              action_taken: isSuspicious ? "PACKET_DROPPED_BY_ARMOUR_GATEWAY" : "ALLOWED_FOR_SMPP_TRANSIT",
              origin_reputation_score: isSuspicious ? 0.12 : 0.98,
              verified_mno_record_match: true,
              queries_completed_in_seconds: 0.045
            }
          };
        }

        setConsoleResult(JSON.stringify(responsePayload, null, 2));
        setSimulationStep("complete");
        setIsSimulating(false);
      }, 1200);

    }, 800);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left space-y-8">
      
      {/* Overview Headings */}
      <div className="border-b border-slate-250 dark:border-slate-800 pb-8 space-y-3">
        <div className="flex items-center gap-2">
          <Cpu className="w-5 h-5 text-[#FE9800]" />
          <span className="text-xs font-mono font-bold tracking-widest text-[#FE9800] uppercase">Developer Interconnect Simulator</span>
        </div>
        <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 dark:text-white">
          Interactive API Sandbox
        </h1>
        <p className="text-sm font-sans text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Test and configure your global SMS or Voice setups in a virtual sandbox container. Adjust parameters, hit simulation, and visually witness the point-of-presence signal route from GTS Switch Servers to the mock cellular mobile node!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left sandbox controls panel */}
        <div className="lg:col-span-4 bg-white dark:bg-[#0B101D] border border-slate-200 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-5">
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white uppercase tracking-wider">
              Console Setup Terminal
            </h3>
            <p className="text-slate-400 text-xs">Configure parameters to trigger standard test payloads</p>
          </div>

          {/* Preset trigger endpoint selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
              Endpoint Route Match
            </label>
            <div className="grid grid-cols-3 gap-1 bg-slate-50 dark:bg-[#121826] p-1 rounded-xl">
              <button
                id="sandbox-endpoint-sms"
                onClick={() => setApiType("sms")}
                className={`py-2 text-[10px] sm:text-xs font-mono font-bold rounded-lg transition-all cursor-pointer ${
                  apiType === "sms" ? "bg-[#FE9800] text-white" : "text-slate-505 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                SMS API
              </button>
              <button
                id="sandbox-endpoint-voice"
                onClick={() => setApiType("voice")}
                className={`py-2 text-[10px] sm:text-xs font-mono font-bold rounded-lg transition-all cursor-pointer ${
                  apiType === "voice" ? "bg-[#FE9800] text-white" : "text-slate-505 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                Voice SIP
              </button>
              <button
                id="sandbox-endpoint-armour"
                onClick={() => setApiType("armour")}
                className={`py-2 text-[10px] sm:text-xs font-mono font-bold rounded-lg transition-all cursor-pointer ${
                  apiType === "armour" ? "bg-[#FE9800] text-white" : "text-slate-505 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                Armour
              </button>
            </div>
          </div>

          {/* Telephone dialing configuration */}
          <div className="space-y-4">
            
            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
                Telephone Destination Address
              </label>
              <div className="flex gap-2">
                <select
                  value={dialingCountry}
                  onChange={(e) => setDialingCountry(e.target.value)}
                  className="px-2 bg-slate-50 dark:bg-[#121826] text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-[#FE9800]"
                >
                  {countriesData.slice(0, 10).map((c) => (
                    <option key={c.code} value={c.prefix}>
                      {c.name} ({c.prefix})
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={targetPhone}
                  onChange={(e) => setTargetPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-[#121826] text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-xl text-sm focus:outline-[#FE9800]"
                />
              </div>
            </div>

            {/* Custom SMS block text inputs or Voice script parameters */}
            {apiType === "sms" && (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
                    Custom Alphanumeric SenderID
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    maxLength={11}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-[#121826] text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-[#FE9800] font-mono"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
                    Message payload body contents
                  </label>
                  <textarea
                    value={smsMessage}
                    rows={3}
                    onChange={(e) => setSmsMessage(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-[#121826] text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-[#FE9800] resize-none font-sans"
                  />
                </div>
              </>
            )}

            {apiType === "voice" && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
                  SIP Dialing Interactive audio stream script
                </label>
                <select className="w-full p-2.5 bg-slate-50 dark:bg-[#121826] text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-none focus:outline-[#FE9800]">
                  <option>Welcome Speech Loop (English WAV Mono 8kHz)</option>
                  <option>Direct OTP Text-To-Speech dial loop</option>
                  <option>Continuous SIP Broadcasting Interlink trunk</option>
                </select>
                <p className="text-[10px] text-slate-400 font-mono mt-1">✓ CLI Direct identification will be forced inside route switch boards.</p>
              </div>
            )}

            {apiType === "armour" && (
              <div className="space-y-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
                    Heuristic simulation threat vector inputs
                  </label>
                  <textarea
                    value={smsMessage}
                    rows={2}
                    onChange={(e) => setSmsMessage(e.target.value)}
                    className="w-full p-3 bg-slate-50 dark:bg-[#121826] text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-xl text-xs focus:outline-[#FE9800] resize-none font-sans"
                  />
                </div>
                <p className="text-[10px] text-[#FE9800] leading-relaxed font-mono">
                  💡 Hint: Type "FREE lottery win $10,000" or start the target phone with "000" to simulate a high-risk grey route spam attack block!
                </p>
              </div>
            )}

            {/* Run Button trigger */}
            <button
              id="sandbox-run-simulation-btn"
              onClick={triggerSimulation}
              disabled={isSimulating}
              className="w-full py-3 px-4 rounded-xl text-sm font-semibold text-white bg-slate-900 border-slate-900 hover:bg-slate-800 dark:bg-[#FE9800] dark:border-[#FE9800] dark:hover:bg-amber-600 transition-colors shadow-lg shadow-orange-500/10 cursor-pointer flex items-center justify-center gap-2"
            >
              {isSimulating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Simulating transit hooks...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Run API Simulation</span>
                </>
              )}
            </button>

          </div>
        </div>

        {/* Center Visual Transit Maps & Console Response Outputs */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Signal path transit visual box */}
          <div className="bg-slate-50 dark:bg-[#0B101D] border border-slate-205 dark:border-slate-800 p-5 rounded-2xl relative overflow-hidden min-h-[140px] flex flex-col justify-between">
            <div className="absolute inset-0 bg-[radial-gradient(#CCCCCC_1px,transparent_1px)] dark:bg-[radial-gradient(#333333_1px,transparent_1px)] [background-size:12px_12px] opacity-15" />
            
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 uppercase relative z-10 select-none">
              <span>Transit Hop Trace</span>
              <span className="text-[#FE9800] font-bold">● Port 3000 Active link</span>
            </div>

            {/* Simulated Animated path route graphics */}
            <div className="flex justify-between items-center my-4 relative z-10 px-4">
              
              {/* Trigger Endpoint Node */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md transition-colors ${
                  simulationStep !== "idle" ? "bg-[#FE9800] ring-4 ring-orange-500/10" : ""
                }`}>
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-400 mt-2">API Switch</span>
              </div>

              {/* Transit hop path arrow dots lines */}
              <div className="flex-1 relative mx-2 h-2 flex items-center justify-center">
                <div className="h-0.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full" />
                
                {/* Visual animating packet ball */}
                {isSimulating && (
                  <div className="absolute h-2.5 w-2.5 bg-[#FE9800] rounded-full shadow shadow-orange-400/80 animate-ping absolute-center"
                       style={{
                         animationDuration: "1s",
                         left: simulationStep === "sending" ? "20%" : simulationStep === "checking" ? "55%" : "90%"
                       }} />
                )}
                <div className="absolute text-[9px] font-mono text-slate-400 dark:text-slate-500 bg-white dark:bg-[#0B101D] px-1.5 uppercase tracking-tighter">
                  {simulationStep === "sending" ? "SMPP BIND" : simulationStep === "checking" ? "ARMOUR SCRN" : "SUCCESS"}
                </div>
              </div>

              {/* Destination Operator Node */}
              <div className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-md transition-all ${
                  simulationStep === "checking" ? "bg-blue-600 ring-4 ring-blue-500/20" : simulationStep === "complete" ? "bg-emerald-500 text-white" : ""
                }`}>
                  {apiType === "armour" ? <ShieldCheck className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-400 mt-2">
                  {apiType === "armour" ? "Spam Guard" : "Terminal POP"}
                </span>
              </div>

            </div>

            {/* Diagnostic parameters text helper output */}
            <div className="text-[10px] font-mono text-slate-400 text-center relative z-10">
              {simulationStep === "idle" && "[Configure dial setups, then trigger simulation pipeline]"}
              {simulationStep === "sending" && `Connecting direct SMPP interconnect socket for destination ${dialingCountry}...`}
              {simulationStep === "checking" && "Heuristics verification: analyzing message fingerprint spam variables..."}
              {simulationStep === "fired" && "Success. Triggering visual payload terminate on target mobile device..."}
              {simulationStep === "complete" && `Packet completed transit diagnostics. Result Code: 200 SUCCESS.`}
            </div>
          </div>

          {/* Real simulated REST response JSON console displays */}
          <div className="bg-slate-950 text-slate-250 font-mono text-xs border border-slate-850 rounded-2xl p-4 min-h-[220px] flex flex-col justify-between shadow-xl">
            <div className="flex justify-between items-center text-[10px] text-slate-400 uppercase tracking-wider border-b border-slate-800/80 pb-2 mb-3">
              <span>Server JSON Response Payload</span>
              <span className="text-emerald-400 font-bold">200 OK</span>
            </div>

            {consoleResult ? (
              <pre className="overflow-auto max-h-[190px] text-emerald-400 text-left leading-normal scrollbar-thin select-all">
                <code>{consoleResult}</code>
              </pre>
            ) : (
              <div className="text-slate-500 italic py-12 text-center text-xs">
                Run simulated API calls to view equivalent response bodies...
              </div>
            )}

            <div className="text-[9px] text-slate-600 uppercase border-t border-slate-900/60 pt-2 text-right">
              Content-Type: application/json; charset=utf-8
            </div>
          </div>

        </div>

        {/* Right Smartphone Screen Device Mockup */}
        <div className="lg:col-span-3 flex justify-center">
          <div className="relative w-[230px] h-[460px] bg-slate-900 rounded-[35px] border-[5px] border-slate-800 shadow-2xl relative overflow-hidden flex flex-col items-center justify-between p-3 select-none">
            
            {/* Top speaker microphone notch bar */}
            <div className="absolute top-2 w-20 h-4 bg-slate-950 rounded-full z-30 flex items-center justify-center">
              <div className="w-6 h-1.5 bg-slate-800 rounded-full" />
            </div>

            {/* Inside Screen Container background layout */}
            <div className="relative w-full h-full bg-slate-100 dark:bg-slate-950 rounded-[28px] overflow-hidden flex flex-col justify-between pt-5 pb-2 text-slate-900 dark:text-white">
              
              {/* Smartphone Top status bar */}
              <div className="flex justify-between items-center px-4 pt-1 text-[9px] font-sans text-slate-550 dark:text-slate-400 font-bold relative z-20 shrink-0">
                <span>07:37 AM</span>
                <span className="text-emerald-500">5G GTS_NET</span>
                <span>89%</span>
              </div>

              {/* Dynamic Notification Bubble Pop-up display */}
              <div className="grow w-full flex flex-col justify-center items-center px-3 text-center space-y-4 relative">
                
                {/* SMS incoming notification */}
                {showSmartphoneNotification && (
                  <div className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-3 rounded-xl shadow-lg animate-bounce text-left space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[10px] text-orange-500 font-heading tracking-wide uppercase flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" />
                        {senderName} SMS
                      </span>
                      <span className="text-[8px] text-slate-400">now</span>
                    </div>
                    <p className="text-[10px] leading-relaxed break-words font-sans text-slate-700 dark:text-slate-300">
                      {smsMessage}
                    </p>
                  </div>
                )}

                {/* Voice Calling modal display popup */}
                {smartphoneRing && (
                  <div className="w-full bg-slate-900/95 text-white p-4 rounded-xl shadow-2xl border border-slate-800 space-y-4 animate-pulse text-center">
                    <div className="w-12 h-12 rounded-full bg-orange-500/15 text-[#FE9800] mx-auto flex items-center justify-center animate-ping">
                      <PhoneCall className="w-5 h-5 animate-pulse" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs font-bold font-heading">INCOMING HOOK DIAL</p>
                      <p className="text-[10px] text-orange-500">GTS Direct SIP trunk</p>
                      <p className="text-[9px] text-slate-400">{dialingCountry} *** ** **</p>
                    </div>
                    
                    {/* Accept decline trigger buttons mockup */}
                    <div className="flex gap-4 justify-center pt-2">
                      <button onClick={() => setSmartphoneRing(false)} className="px-3 py-1 bg-red-600 text-white rounded-lg text-[9px] font-bold cursor-pointer">Decline</button>
                      <button onClick={() => { setSmartphoneRing(false); alert("GTS Interactive Voice Loop connected successfully. CLI verified."); }} className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-[9px] font-bold cursor-pointer">Accept</button>
                    </div>
                  </div>
                )}

                {/* Default standby display when idle */}
                {!showSmartphoneNotification && !smartphoneRing && (
                  <div className="space-y-1 opacity-25 flex flex-col items-center">
                    <Smartphone className="w-10 h-10 text-slate-400 dark:text-slate-700 animate-pulse" />
                    <p className="text-[9px] font-mono uppercase tracking-widest text-slate-450 dark:text-slate-600">STANDBY NET_NODE</p>
                  </div>
                )}

              </div>

              {/* Bottom device navigation slider strip */}
              <div className="flex justify-center shrink-0">
                <div className="w-20 h-1.5 bg-slate-400 dark:bg-slate-75 *0 dark:bg-slate-800 rounded-full" />
              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
