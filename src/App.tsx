import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { MainLandingView } from "./components/MainLandingView";

export default function App() {
  
  // Map page/routes names to single-page section scrolling
  const handleScrollRouter = (page: string) => {
    if (page === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (page === "mno" || page === "solutions" || page === "about") {
      const servicesEl = document.getElementById("gts-services");
      servicesEl?.scrollIntoView({ behavior: "smooth" });
    } else if (page === "contact") {
      const contactEl = document.getElementById("gts-contact");
      contactEl?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col justify-between antialiased selection:bg-[#004B87] selection:text-white font-sans">
      
      {/* 1. STICKY MODERN WHITE NAVBAR */}
      <Navbar />

      {/* 2. MAIN ACTIVE REGION */}
      <main className="flex-grow">
        <MainLandingView />
      </main>

      {/* 3. ENTERPRISE COHESIVE FOOTER */}
      <Footer setActivePage={handleScrollRouter} />

    </div>
  );
}

