import { useState } from "react";
import { countriesData, CountryData } from "../data/countries";
import { DollarSign, Search, Calculator, Check, ArrowRight, TrendingDown, Clock, ShieldCheck, Mail } from "lucide-react";

interface PricingViewProps {
  setActiveTab: (tab: string) => void;
  isDarkMode: boolean;
}

export function PricingView({ setActiveTab, isDarkMode }: PricingViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState<"sms" | "voice">("sms");
  const [volume, setVolume] = useState(100000); // Default 100k messages or mins

  const [activeCountry, setActiveCountry] = useState<CountryData>(countriesData[2]); // Default India

  // Filter country selection by text input search
  const filteredCountries = countriesData.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.prefix.includes(searchQuery)
  );

  // Compute tier discounts based on quantities
  const getVolumeDiscountPercentage = (qty: number) => {
    if (qty >= 1000000) return 20; // 20% discount on 1M+
    if (qty >= 500000) return 15;  // 15% discount on 500k
    if (qty >= 100000) return 10;  // 10% discount on 100k
    if (qty >= 50000) return 5;    // 5% discount on 50k
    return 0;
  };

  const discountVal = getVolumeDiscountPercentage(volume);
  const rawRate = selectedService === "sms" ? activeCountry.smsRate : activeCountry.voiceRate;
  const discountedRate = rawRate * (1 - discountVal / 100);
  const totalCost = volume * discountedRate;

  const quickVolumes = [10000, 50000, 250000, 1000000];

  const handleClaimQuote = () => {
    // Scroll programmatically straight back down to contact forms with text setup
    const contactAnchor = document.getElementById("contact-form-section");
    const labelField = document.getElementById("contact-form-submit-btn");
    
    // Transfer variables into the HTML inputs
    const consentInput = document.getElementById("consent-check") as HTMLInputElement;
    if (consentInput) {
      consentInput.checked = true;
    }

    // Attempt to parse out query
    const messageArea = document.querySelector("textarea") as HTMLTextAreaElement;
    if (messageArea) {
      messageArea.value = `Hello GTS NOC Operations, I generated a custom Quote on the calculator portal for country: ${activeCountry.name} (${activeCountry.prefix}). Specified target volume: ${volume.toLocaleString()} units of ${selectedService.toUpperCase()} service. Estimated monthly cost calculation: $${totalCost.toFixed(2)} USD under wholesale discount of ${discountVal}%. Please get in touch for SMPP / SIP setups.`;
    }

    // Return to landing page layout tab
    setActiveTab("landing");
    
    setTimeout(() => {
      if (contactAnchor) {
        contactAnchor.scrollIntoView({ behavior: "smooth" });
      }
    }, 200);
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left space-y-8">
      
      {/* Overview Headings */}
      <div className="border-b border-slate-250 dark:border-slate-800 pb-8 space-y-3">
        <div className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-[#FE9800]" />
          <span className="text-xs font-mono font-bold tracking-widest text-[#FE9800] uppercase">GTS Wholesale Tariff Estimator</span>
        </div>
        <h1 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 dark:text-white">
          Tariff Quote Calculator
        </h1>
        <p className="text-sm font-sans text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed">
          Estimate carrier-rate discounts mapping direct interconnect points. Choose targeted wholesale destinations, modify expected volume limits via interactive slides, and obtain instantaneous bulk estimates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Search Country options grid */}
        <div className="lg:col-span-4 space-y-4">
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white uppercase tracking-wider">
              1. Choose Destination
            </h3>
            <p className="text-slate-400 text-xs">Search and select country point of delivery</p>
          </div>

          <div className="relative flex items-center mb-3">
            <input
              type="text"
              placeholder="Search by name or dialing code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-3 py-2 pl-9 bg-white dark:bg-[#0B101D] border border-slate-205 dark:border-slate-800 text-xs text-slate-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-[#FE9800]"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          </div>

          <div className="border border-slate-200 dark:border-slate-850 rounded-xl max-h-[290px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-[#0B101D] scrollbar-thin">
            {filteredCountries.length > 0 ? (
              filteredCountries.map((country) => (
                <button
                  key={country.code}
                  onClick={() => setActiveCountry(country)}
                  className={`w-full px-4 py-3 flex items-center justify-between text-left transition-colors cursor-pointer ${
                    activeCountry.code === country.code
                      ? "bg-orange-500/[0.04] text-[#FE9800] dark:bg-orange-500/[0.02] font-semibold"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/20"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-500 dark:text-slate-400">
                      {country.code}
                    </span>
                    <span className="text-sm font-sans">{country.name}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-450 dark:text-slate-500">
                    {country.prefix}
                  </span>
                </button>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-xs text-slate-400">
                No destination codes match "{searchQuery}"
              </div>
            )}
          </div>
        </div>

        {/* Dynamic calculation workspace slider panels */}
        <div className="lg:col-span-8 space-y-6">
          <div className="p-6 bg-white dark:bg-[#0B101D] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div className="text-left">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">Selected Carrier Trunk Destination</p>
                <h2 className="font-heading font-bold text-xl text-slate-900 dark:text-white flex items-center gap-2 mt-1">
                  {activeCountry.name} Route ({activeCountry.prefix})
                </h2>
              </div>

              {/* Service button selectors type toggles */}
              <div className="flex bg-slate-100 dark:bg-[#121826] p-1 rounded-xl self-start sm:self-auto">
                <button
                  id="pricing-toggle-sms"
                  onClick={() => setSelectedService("sms")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedService === "sms" ? "bg-slate-900 dark:bg-[#FE9800] text-white font-bold" : "text-slate-505 dark:text-slate-400"
                  }`}
                >
                  A2P Message
                </button>
                <button
                  id="pricing-toggle-voice"
                  onClick={() => setSelectedService("voice")}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedService === "voice" ? "bg-slate-900 dark:bg-[#FE9800] text-white font-bold" : "text-slate-505 dark:text-slate-400"
                  }`}
                >
                  SIP Voice Call
                </button>
              </div>
            </div>

            {/* Range slider interface for quantity configuration */}
            <div className="space-y-4 text-left">
              <div className="flex justify-between items-baseline">
                <label className="text-xs font-semibold uppercase text-slate-500 tracking-wider">
                  2. Modify Expected Monthly Traffic Volume
                </label>
                <span className="text-xl font-heading font-black text-[#FE9800]">
                  {volume.toLocaleString()} <span className="text-[12px] font-mono text-slate-405 dark:text-slate-500 font-bold">{selectedService === "sms" ? "SMS" : "Mins"}/mo</span>
                </span>
              </div>

              <input
                type="range"
                min="1000"
                max="1000000"
                step="1000"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full h-2 bg-slate-150 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#FE9800]"
              />

              {/* Fast presets buttons */}
              <div className="flex gap-2">
                {quickVolumes.map((v) => (
                  <button
                    key={v}
                    id={`pricing-qty-preset-${v}`}
                    onClick={() => setVolume(v)}
                    className={`px-3 py-1.5 bg-slate-50 hover:bg-slate-100 dark:bg-[#121826] dark:hover:bg-slate-800 text-xs font-mono rounded-lg transition-colors cursor-pointer border border-slate-201 dark:border-slate-800 text-slate-700 dark:text-slate-350 ${
                      volume === v ? "border-[#FE9800] dark:border-[#FE9800] text-[#FE9800] dark:text-[#FE9800] font-bold" : ""
                    }`}
                  >
                    {v >= 1000000 ? "1M (Enterprise)" : v >= 100000 ? `${v / 1000}k` : `${v / 1000}k`}
                  </button>
                ))}
              </div>
            </div>

            {/* Comprehensive Calculated Specs grid displaying metrics */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              
              {/* Calculated results */}
              <div className="md:col-span-7 bg-slate-50 dark:bg-[#121826] p-5 rounded-2xl border border-slate-200 dark:border-slate-800 text-left space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-mono font-bold text-[#FE9800] bg-orange-500/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    Computed Tariff Quote Estimates
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-baseline text-xs border-b border-slate-220/80 border-dashed border-slate-200 dark:border-slate-800 pb-2">
                    <span className="text-slate-450 dark:text-slate-500 font-medium">Standard Retail Rate:</span>
                    <span className="font-mono text-slate-600 dark:text-slate-400">${rawRate.toFixed(4)} USD</span>
                  </div>

                  <div className="flex justify-between items-baseline text-xs border-b border-slate-220/80 border-dashed border-slate-200 dark:border-slate-800 pb-2 text-emerald-500 font-bold">
                    <span className="flex items-center gap-1.5">
                      <TrendingDown className="w-3.5 h-3.5" />
                      Wholesale Tier Volume Discount:
                    </span>
                    <span className="font-mono">-{discountVal}%</span>
                  </div>

                  <div className="flex justify-between items-baseline text-xs border-b border-slate-220/80 border-dashed border-slate-200 dark:border-slate-800 pb-2">
                    <span className="text-slate-450 dark:text-slate-500 font-medium">Discounted Unit Rate:</span>
                    <span className="font-mono font-bold dark:text-slate-200 text-[#FE9800]">${discountedRate.toFixed(5)} USD</span>
                  </div>

                  <div className="flex justify-between items-baseline pt-2">
                    <span className="text-sm font-bold text-slate-909 dark:text-slate-100">Calculated Monthly Spend:</span>
                    <span className="text-2xl font-heading font-black dark:text-white text-slate-950 flex items-center">
                      <DollarSign className="w-5 h-5 text-slate-500 shrink-0" />
                      {totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Route SLA telemetry metrics panel side */}
              <div className="md:col-span-5 flex flex-col justify-between text-xs space-y-3 p-1">
                <div className="space-y-1 text-left">
                  <p className="text-slate-450 dark:text-slate-500 uppercase tracking-widest font-mono text-[9px]">Route Delivery SLA Guarantee</p>
                  <p className="font-bold text-slate-900 dark:text-slate-200">GTS Direct Peering Specs</p>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                      <Clock className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-left leading-tight">
                      <p className="font-bold text-[10px] text-slate-400 uppercase">Transit Ping Latency</p>
                      <p className="font-mono font-bold font-semibold dark:text-slate-300">{activeCountry.latency}ms average</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-left leading-tight">
                      <p className="font-bold text-[10px] text-slate-400 uppercase">Delivery SLA Ratio</p>
                      <p className="font-mono font-bold font-semibold dark:text-slate-300">{activeCountry.reliability}% completed</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center shrink-0">
                      <DollarSign className="w-3.5 h-3.5" />
                    </div>
                    <div className="text-left leading-tight">
                      <p className="font-bold text-[10px] text-slate-400 uppercase">Direct Carrier Channels</p>
                      <p className="font-mono font-bold font-semibold dark:text-slate-300">{activeCountry.mnoCount} direct MNO partners</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Streamlined main Quote submission conversion trigger */}
            <button
              id="pricing-claim-quote-btn"
              onClick={handleClaimQuote}
              className="w-full py-4 px-6 rounded-xl text-sm font-bold text-white bg-slate-900 border-slate-900 hover:bg-slate-804 dark:bg-[#FE9800] dark:border-[#FE9800] dark:hover:bg-amber-600 transition-all shadow-xl shadow-orange-500/15 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Verify & Claim Direct Wholesale Quote</span>
              <ArrowRight className="w-4 h-4 animate-bounce-right" />
            </button>

          </div>
        </div>

      </div>

    </div>
  );
}
