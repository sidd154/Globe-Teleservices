import React, { useState, FormEvent, useRef } from "react";
import { 
  PhoneCall, 
  MessageSquare, 
  ShieldCheck, 
  Smartphone, 
  ArrowRight, 
  CheckCircle, 
  Mail, 
  MapPin, 
  Clock, 
  Building2, 
  Globe, 
  Award,
  ChevronDown,
  Send,
  Lock
} from "lucide-react";
import { motion } from "motion/react";
import { ScrollReveal } from "./ScrollReveal";

export function MainLandingView() {
  const contactFormRef = useRef<HTMLDivElement>(null);
  
  // Accordion state for FAQ
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Form State
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [inquiryData, setInquiryData] = useState({
    fullName: "",
    businessEmail: "",
    companyName: "",
    serviceNeeded: "A2P SMS Delivery",
    message: ""
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setInquiryData({
      ...inquiryData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inquiryData.fullName && inquiryData.businessEmail) {
      setFormSubmitted(true);
    }
  };

  const scrollToContact = () => {
    contactFormRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const services = [
    {
      icon: MessageSquare,
      title: "Direct A2P SMS Hubbing",
      desc: "Instant transactional alerts and secure OTP deliveries across direct Tier-1 SMS connections. Engineered for high delivery rates, secure billing paths, and minimal latency.",
      stats: "Delivery over direct binds with principal global carriers"
    },
    {
      icon: PhoneCall,
      title: "Premium Voice CLI Interconnect",
      desc: "Wholesale voice termination through clean physical ports, yielding excellent Answer Seizure Ratios (ASR) and perfect Voice quality caller-ID parameters.",
      stats: "End-to-end Call Line Identification (CLI) verification"
    },
    {
      icon: ShieldCheck,
      title: "MNO Security & Fraud Shield",
      desc: "Advanced SMS firewalls (Armour) designed to block unwanted traffic, bypass schemes, and message spoofing, helping mobile networks secure their margins.",
      stats: "Legitimate monetization of unofficial text pathways"
    },
    {
      icon: Smartphone,
      title: "Unified CPaaS & e-SIMs",
      desc: "Reach audiences globally via verified WhatsApp APIs, conversational messaging, and dynamic remote travel cellular profiles with seamless integrations.",
      stats: "Coverage spanning across more than 160 countries"
    }
  ];

  const credentials = [
    {
      icon: Award,
      title: "ISO 27001 Certified",
      desc: "Meets rigorous international standards for Information Security Management Systems, ensuring client data remains safe."
    },
    {
      icon: Globe,
      title: "Bilateral Coverage",
      desc: "Direct agreements and private connections to support high-capacity messaging in over 140 countries."
    },
    {
      icon: Lock,
      title: "GDPR Compliant",
      desc: "Built with standard privacy-by-design structures, protecting customer records and message payloads securely."
    }
  ];

  const faqs = [
    {
      q: "How does Globe Teleservices secure high A2P SMS delivery rates?",
      a: "Globe Teleservices operates a Tier-1 high-capacity SMS hub with directly managed bilateral carrier connections. By avoiding dynamic aggregators and maintaining direct links, we provide fast delivery times and high uptime statistics."
    },
    {
      q: "What types of carrier security does the Armour framework provide?",
      a: "Armour is our premium SMS security solution for Mobile Network Operators. It screens messaging headers at the interconnect level to block bypass networks, filter phishing attempts, and ensure all incoming messages are billed correctly under regional MNO tariffs."
    },
    {
      q: "Does GTS support wholesale voice CLI termination?",
      a: "Yes. GTS is an established international voice carrier, transmitting voice traffic via official calling lines. This guarantees clear vocal quality, valid caller identity displays, and prompt system connections for corporate clients."
    },
    {
      q: "How can we request custom Service Level Agreements (SLAs)?",
      a: "Interested carriers, enterprises, or network operators can use our Inquiry Form below to contact a GTS specialist. We draft custom agreements to specify volume pricing, delivery bounds, and designated support parameters."
    }
  ];

  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  return (
    <div className="bg-white">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-32 overflow-hidden bg-gradient-to-b from-slate-50 to-white text-left">
        {/* Ambient background gradients */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-sky-500/5 rounded-full blur-[140px]" />
          <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-7 space-y-8">
              <ScrollReveal direction="up" delay={0.1}>
                <span className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold tracking-widest uppercase rounded-full text-[#004B87] bg-blue-50 border border-blue-100">
                  <span className="w-2 h-2 rounded-full bg-[#F58220] animate-pulse" />
                  Enterprise Carrier Platform
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.1]">
                  Global Connectivity. <br />
                  <span className="text-[#F58220]">
                    Direct Interconnects.
                  </span>
                </h1>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.3}>
                <p className="text-lg text-slate-600 leading-relaxed font-sans max-w-2xl">
                  Connect securely with carriers and clients globally. Globe Teleservices offers secure high-capacity messaging, premium international voice interconnection, and advanced SMS firewalls to protect subscriber networks and drive message deliverability.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.4}>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={scrollToContact}
                    className="px-8 py-4 rounded-xl text-sm font-bold tracking-wide text-white bg-[#004B87] hover:bg-[#F58220] hover:scale-[1.02] transition-all duration-300 shadow-lg shadow-blue-900/10 cursor-pointer flex items-center gap-2"
                  >
                    <span>Connect with GTS</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      const servicesEl = document.getElementById("gts-services");
                      servicesEl?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-8 py-4 rounded-xl text-sm font-semibold tracking-wide border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-all duration-300 cursor-pointer"
                  >
                    Explore Services
                  </button>
                </div>
              </ScrollReveal>

              {/* Compliance Badges */}
              <ScrollReveal direction="up" delay={0.5} className="pt-8 border-t border-slate-100 grid grid-cols-3 gap-6 text-xs text-slate-500 font-mono">
                <div>
                  <p className="font-bold text-slate-900 uppercase">ISO 27001</p>
                  <p className="text-slate-500 mt-0.5">Secure storage & payload transit</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900 uppercase">SLA Backed</p>
                  <p className="text-slate-500 mt-0.5">High delivering transactional alerts</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900 uppercase">GDPR Security</p>
                  <p className="text-slate-500 mt-0.5">Dedicated subscriber privacy controls</p>
                </div>
              </ScrollReveal>
            </div>

            {/* Visual Frame */}
            <div className="lg:col-span-5 relative">
              <ScrollReveal direction="right" delay={0.3}>
                <div className="relative p-1 bg-gradient-to-tr from-[#004B87] to-amber-500 rounded-3xl shadow-xl overflow-hidden">
                  <div className="bg-white p-8 sm:p-10 rounded-[22px] text-left space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 py-2 px-4 bg-blue-50 border-l border-b border-blue-100 text-[#004B87] text-[10px] font-bold font-mono uppercase rounded-bl-xl">
                      Global Footprint
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading font-black text-2xl text-slate-900 leading-tight">
                        Established Scale
                      </h3>
                      <p className="text-xs text-slate-500">
                        Reliable international platform connecting direct markets.
                      </p>
                    </div>

                    {/* Quick highlight cards */}
                    <div className="space-y-4">
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#F58220] mt-1.5 shrink-0" />
                        <div>
                          <p className="font-bold text-xs text-slate-900 uppercase tracking-wider">140+ Direct Interconnects</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">Direct connections with Tier-1 partners bypass intermediaries.</p>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#004B87] mt-1.5 shrink-0" />
                        <div>
                          <p className="font-bold text-xs text-slate-900 uppercase tracking-wider">High Uptime Gateway</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">Engineered with multi-path network backups for critical OTP dispatches.</p>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#F58220] mt-1.5 shrink-0" />
                        <div>
                          <p className="font-bold text-xs text-slate-900 uppercase tracking-wider">Verified Voice Infrastructure</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">Full caller identity preservation over direct wholesale routes.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section id="gts-services" className="py-28 bg-white border-y border-slate-100 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
            <ScrollReveal direction="up">
              <span className="text-xs font-bold tracking-widest text-[#F58220] uppercase bg-orange-50 border border-orange-100 px-3.5 py-1 rounded-full inline-block">
                Core Capabilities
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
                High-Performance Solutions
              </h2>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.2}>
              <p className="text-slate-6050 text-slate-600 leading-relaxed text-sm sm:text-base">
                Globe Teleservices provides secure networks, direct signaling links, and clean carrier endpoints.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 text-left">
            {services.map((service, index) => {
              const IconComp = service.icon;
              return (
                <ScrollReveal key={index} direction="up" delay={index * 0.1}>
                  <div className="p-8 bg-white border border-slate-100 rounded-3xl hover:border-[#004B87] hover:shadow-xl hover:shadow-slate-100/40 transition-all duration-300 flex flex-col justify-between h-full min-h-[250px]">
                    <div className="space-y-6">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#004B87] flex items-center justify-center">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-heading font-black text-xl text-slate-900 tracking-tight">
                          {service.title}
                        </h3>
                        <p className="text-slate-600 text-sm leading-relaxed">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                    <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F58220]" />
                      <span className="text-xs font-mono font-bold text-[#004B87] tracking-tight uppercase">
                        {service.stats}
                      </span>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. CORPORATE PROFILE SECTION */}
      <section className="py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-8 text-left">
              <ScrollReveal direction="up">
                <span className="text-xs font-bold tracking-widest text-[#004B87] uppercase bg-blue-50 border border-blue-100 px-3.5 py-1 rounded-full inline-block">
                  About the Platform
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
                  Providing Reliable Networks <br />
                  <span className="text-[#F58220]">With Complete Compliance</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                  For more than a decade, Globe Teleservices has served Tier-1 mobile network operators and international corporate clients. We secure message traffic and clear international voice connections to maintain premium deliverability.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.3} className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#F58220] shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-sm">Direct connections avoid grey-route bypass networks</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#F58220] shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-sm">Redundant switches maintain high delivery performance</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[#F58220] shrink-0 mt-0.5" />
                  <p className="text-slate-700 text-sm">Responsive corporate accounts team with robust SLA dispatches</p>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              {credentials.map((cred, idx) => {
                const CredIcon = cred.icon;
                return (
                  <ScrollReveal key={idx} direction="left" delay={idx * 0.1}>
                    <div className="p-6 bg-white border border-slate-100 rounded-2xl flex gap-5 items-start text-left hover:shadow-md transition-shadow">
                      <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#F58220] flex items-center justify-center shrink-0">
                        <CredIcon className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-heading font-bold text-slate-900 text-sm sm:text-base">
                          {cred.title}
                        </h4>
                        <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                          {cred.desc}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* 4. DESIGNED INQUIRY / CONTACT SECTION */}
      <section ref={contactFormRef} className="py-28 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Context Sidebar */}
            <div className="lg:col-span-5 text-left space-y-8">
              <ScrollReveal direction="up">
                <span className="text-xs font-bold tracking-widest text-[#F58220] uppercase bg-orange-50 border border-orange-100 px-3.5 py-1 rounded-full inline-block">
                  Corporate Partnership
                </span>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.1}>
                <h2 className="font-heading font-black text-3xl sm:text-4xl text-slate-900 tracking-tight">
                  Inquire For System Integration
                </h2>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.2}>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  Connect with a wholesale GTS accounts manager to discuss custom volumes, secure dedicated ports, or configure firewalls.
                </p>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={0.3} className="space-y-6 font-mono text-xs text-slate-600">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#004B87] shrink-0" />
                  <span>sales@globeteleservices.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#004B87] shrink-0" />
                  <span>24 / 7 Network Operations Center (NOC)</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-[#004B87] shrink-0" />
                  <span>HQ: Gurgaon, Haryana, India. Hub: Singapore.</span>
                </div>
              </ScrollReveal>
            </div>

            {/* Practical Contact Card Form */}
            <div className="lg:col-span-7">
              <ScrollReveal direction="up" delay={0.2}>
                <div className="p-8 bg-slate-50 border border-slate-100 rounded-3xl text-left shadow-sm">
                  {formSubmitted ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-blue-50 text-[#004B87] flex items-center justify-center mx-auto">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h3 className="font-heading font-black text-2xl text-slate-900">
                        Inquiry Received
                      </h3>
                      <p className="text-slate-600 max-w-md mx-auto text-sm">
                        Thank you for your response. An account administrator will evaluate your business requirements and email you back within 24 working hours.
                      </p>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="px-6 py-2.5 bg-[#004B87] text-white font-bold rounded-xl text-xs hover:bg-[#F58220] transition-colors mt-4 cursor-pointer"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="fullName"
                            required
                            value={inquiryData.fullName}
                            onChange={handleFormChange}
                            placeholder="e.g. Robert Chen"
                            className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-[#004B87] focus:outline-none rounded-xl text-sm text-slate-800 transition-colors"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                            Business Email *
                          </label>
                          <input
                            type="email"
                            name="businessEmail"
                            required
                            value={inquiryData.businessEmail}
                            onChange={handleFormChange}
                            placeholder="e.g. rchen@carrier.com"
                            className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-[#004B87] focus:outline-none rounded-xl text-sm text-slate-800 transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                            Company Name *
                          </label>
                          <input
                            type="text"
                            name="companyName"
                            required
                            value={inquiryData.companyName}
                            onChange={handleFormChange}
                            placeholder="e.g. Telecom Carrier Corp"
                            className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-[#004B87] focus:outline-none rounded-xl text-sm text-slate-800 transition-colors"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                            Required Service *
                          </label>
                          <select
                            name="serviceNeeded"
                            value={inquiryData.serviceNeeded}
                            onChange={handleFormChange}
                            className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-[#004B87] focus:outline-none rounded-xl text-sm text-slate-800 transition-colors"
                          >
                            <option value="A2P SMS Delivery">A2P SMS Delivery</option>
                            <option value="Voice CLI Interconnect">Voice CLI Interconnect</option>
                            <option value="MNO Security Firewall">MNO Security Firewall</option>
                            <option value="CPaaS & e-SIM solutions">CPaaS & e-SIM solutions</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide">
                          Brief Inquiry Message *
                        </label>
                        <textarea
                          name="message"
                          required
                          rows={4}
                          value={inquiryData.message}
                          onChange={handleFormChange}
                          placeholder="Please let us know your estimated volumes or target termination requirements..."
                          className="w-full px-4 py-3 bg-white border border-slate-200 focus:border-[#004B87] focus:outline-none rounded-xl text-sm text-slate-800 transition-colors resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 bg-[#004B87] hover:bg-[#F58220] text-white font-bold text-xs tracking-wider rounded-xl transition-all duration-300 shadow-md shadow-blue-900/10 cursor-pointer uppercase flex items-center justify-center gap-2"
                      >
                        <span>Submit Partnership Inquiry</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 5. FAQs ACCORDION SECTION */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <ScrollReveal direction="up">
              <span className="text-xs font-bold tracking-widest text-[#004B87] uppercase bg-blue-50 border border-blue-100 px-3.5 py-1 rounded-full inline-block">
                Assistance Hub
              </span>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={0.1}>
              <h2 className="font-heading font-black text-3xl text-slate-900">
                Frequently Answered Questions
              </h2>
            </ScrollReveal>
          </div>

          <div className="space-y-4 text-left">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <ScrollReveal key={index} direction="up" delay={index * 0.05}>
                  <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden transition-all duration-200">
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left font-bold text-slate-900 hover:text-[#004B87] transition-colors focus:outline-none"
                    >
                      <span className="text-sm sm:text-base pr-4">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#004B87]" : ""
                        }`}
                      />
                    </button>
                    
                    <div
                      className={`overflow-hidden transition-all duration-300 ${
                        isOpen ? "max-h-56 border-t border-slate-50" : "max-h-0"
                      }`}
                    >
                      <div className="p-6 text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50/50">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
