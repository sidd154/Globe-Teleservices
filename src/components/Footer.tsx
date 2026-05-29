import { Globe, ArrowUp, Send, Check } from "lucide-react";
import { useState, FormEvent } from "react";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  setActivePage: (page: string) => void;
}

export function Footer({ setActivePage }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail("");
      }, 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-slate-900 text-slate-350 pt-20 pb-10 border-t border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Intro Column */}
          <div className="space-y-5 text-left">
            <div className="flex items-center cursor-pointer" onClick={() => { setActivePage("home"); scrollToTop(); }}>
              <BrandLogo variant="dark" className="h-12 sm:h-14" />
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Serving tier-1 enterprise and wholesale mobile network operators (MNO) with secure A2P SMS delivery, carrier firewalls, direct interconnect voice termination, and anti-fraud armor since 2013.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono font-bold text-slate-400">
              <span className="px-2.5 py-1 bg-slate-800 rounded-md border border-slate-700">ISO 27001 SECURE</span>
              <span className="px-2.5 py-1 bg-slate-800 rounded-md border border-slate-700">GDPR COMPLIANT</span>
            </div>
          </div>

          {/* Quick Platform Links */}
          <div className="text-left">
            <h4 className="font-heading text-xs font-bold tracking-widest text-slate-400 uppercase mb-5">
              Enterprise Navigation
            </h4>
            <ul className="space-y-3 text-xs text-slate-355 font-medium">
              <li>
                <button onClick={() => { setActivePage("home"); scrollToTop(); }} className="hover:text-[#FE9800] text-slate-350 transition-colors cursor-pointer text-left block">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage("solutions"); scrollToTop(); }} className="hover:text-[#FE9800] text-slate-350 transition-colors cursor-pointer text-left block">
                  Wholesale Telecom Solutions
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage("mno"); scrollToTop(); }} className="hover:text-[#FE9800] text-slate-350 transition-colors cursor-pointer text-left block">
                  MNO Security & Monetization
                </button>
              </li>
              <li>
                <button onClick={() => { setActivePage("about"); scrollToTop(); }} className="hover:text-[#FE9800] text-slate-350 transition-colors cursor-pointer text-left block">
                  Corporate Profile & Scale
                </button>
              </li>
            </ul>
          </div>

          {/* Core Telecom APIs */}
          <div className="text-left">
            <h4 className="font-heading text-xs font-bold tracking-widest text-slate-400 uppercase mb-5">
              Core Interconnections
            </h4>
            <ul className="space-y-3 text-xs text-slate-400 font-medium">
              <li>
                <span className="hover:text-[#FE9800] transition-colors block">A2P Messaging & OTP SMS Hubbing</span>
              </li>
              <li>
                <span className="hover:text-[#FE9800] transition-colors block">Smart Voice Delivery & SIP Termination</span>
              </li>
              <li>
                <span className="hover:text-[#FE9800] transition-colors block">Armour Fraud Shield Gateway</span>
              </li>
              <li>
                <span className="hover:text-[#FE9800] transition-colors block">Global DID Virtual Phone Blocks</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Panel */}
          <div className="text-left space-y-4">
            <h4 className="font-heading text-xs font-bold tracking-widest text-slate-400 uppercase">
              Global Telecom Brief
            </h4>
            <p className="text-xs text-slate-355 leading-relaxed text-slate-400">
              Subscribe to receive latest notifications on network upgrades, active gateway POPs, and technical releases.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Business email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-800 text-white placeholder-slate-500 rounded-xl text-xs border border-slate-700 focus:outline-[#FE9800] outline-none"
              />
              <button
                type="submit"
                id="footer-submit-email"
                className="p-2.5 rounded-xl bg-[#FE9800] text-slate-900 hover:bg-amber-500 transition-colors cursor-pointer flex items-center justify-center min-w-[44px]"
                aria-label="Submit email"
              >
                {subscribed ? <Check className="w-4 h-4 text-slate-900" /> : <Send className="w-4 h-4 text-slate-900" />}
              </button>
            </form>
            {subscribed && (
              <p className="text-[10px] text-orange-400 mt-2 font-mono">✓ Successfully subscribed to network updates.</p>
            )}
          </div>
        </div>

        {/* Global Offices */}
        <div className="border-t border-slate-800 pt-10 pb-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-[11px] text-slate-400 font-mono tracking-tight text-left">
          <div>
            <p className="text-white font-bold uppercase mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FE9800]" />
              INDIA OFFICE (HQ)
            </p>
            <p className="leading-relaxed">6th Floor, Tower B, Unitech Cyber Park, Sector 39, Gurgaon, Haryana 122001, India.</p>
          </div>
          <div>
            <p className="text-white font-bold uppercase mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              SINGAPORE HUB
            </p>
            <p className="leading-relaxed">Marina Bay Financial Suite 48-10, Central Area, Singapore.</p>
          </div>
          <div>
            <p className="text-white font-bold uppercase mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
              LONDON NODE
            </p>
            <p className="leading-relaxed">85 Great Portland St, Fitzrovia, London, United Kingdom.</p>
          </div>
        </div>

        {/* Bottom copyright disclosure */}
        <div className="border-t border-slate-800/80 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-left">
          <p>© {new Date().getFullYear()} Globe Teleservices Limited. All rights reserved. Registered ILD Operator.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">Acceptable Use Policy</span>
            <span className="hover:text-slate-400 transition-colors cursor-pointer">SLA Agreement</span>
            <button
              id="footer-scroll-top-btn"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-all cursor-pointer border border-slate-700"
              title="Scroll to top of page"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span className="font-mono text-[10px] font-bold">TOP</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
