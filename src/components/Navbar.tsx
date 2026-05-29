import { BrandLogo } from "./BrandLogo";

export function Navbar() {
  const handleContactClick = () => {
    const contactEl = document.getElementById("gts-contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Frame */}
          <div 
            className="flex items-center cursor-pointer select-none" 
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            <BrandLogo variant="light" className="h-11 sm:h-13" />
          </div>

          {/* Controls / Dedicated CTA Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleContactClick}
              className="px-5 py-2.5 rounded-xl text-xs font-bold tracking-wider text-white bg-[#004B87] hover:bg-[#F58220] hover:scale-[1.02] shadow-sm transition-all cursor-pointer"
            >
              Contact GTS
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

