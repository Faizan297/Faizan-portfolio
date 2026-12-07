import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Sparkles, ChevronRight } from "lucide-react";

const navlinks = [
  { href: "#about", label: "About" },
  { href: "#project", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  // Mobile browsers me :active states ko instantly trigger karne ke liye
  useEffect(() => {
    const enableActiveTouch = () => {};
    window.addEventListener("touchstart", enableActiveTouch, { passive: true });
    return () => window.removeEventListener("touchstart", enableActiveTouch);
  }, []);

  // Scroll detection & active section spy
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = navlinks.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Menu open hone par background scrolling freeze karna
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#060b0e]/90 backdrop-blur-2xl border-b border-teal-500/15 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.7)]"
            : "bg-transparent py-7 border-b border-white/[0.04]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Brand / Logo (Original exact alignment) */}
          <a href="#" className="flex items-center group h-12 w-12">
            <div className="absolute top-1/2 left-0 -translate-y-1/2 flex items-center pointer-events-none">
              <div className="absolute -inset-1.5 bg-teal-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img
                src="/Faizan-logo.png"
                alt="Faizan Logo"
                className="relative left-10 h-[110px] max-w-none w-auto object-contain filter drop-shadow-[0_2px_12px_rgba(20,184,166,0.35)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </a>

          {/* Center Navigation Bar (Original exact alignment) */}
          <nav className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/10 backdrop-blur-md relative left-20">
            {navlinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`group relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-teal-300 bg-teal-500/10 border border-teal-500/30 shadow-[0_0_20px_rgba(20,184,166,0.25)]"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-400 shadow-[0_0_8px_#14b8a6]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Section: Status Indicator & Action CTA (Original exact alignment) */}
          <div className="hidden md:flex items-center gap-5 relative left-20">
            {/* Live Availability Radar */}
            <div className="hidden xl:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/20">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-emerald-400">Available</span>
            </div>

            {/* Primary CTA Button */}
            <a
              href="#contact"
              className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold tracking-wide text-black transition-all duration-300 bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-400 hover:brightness-110 shadow-[0_0_25px_rgba(45,212,191,0.35)] hover:shadow-[0_0_35px_rgba(45,212,191,0.55)] active:scale-95 overflow-hidden"
            >
              <span className="absolute inset-0 w-1/2 h-full bg-white/30 skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out" />
              <Sparkles className="w-4 h-4 text-black" />
              <span>Contact Me</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className="lg:hidden p-2.5 rounded-xl text-zinc-300 hover:text-white bg-white/[0.04] border border-white/10 hover:border-teal-500/30 transition-all active:scale-90"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* Dimmed Backdrop (Click outside to close) */}
      <div
        onClick={() => setIsMobileMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/75 backdrop-blur-sm transition-opacity duration-200 lg:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Fast & Smooth Glassmorphic Mobile Slide Drawer */}
      <div
        className={`fixed top-[75px] left-4 right-4 z-40 lg:hidden rounded-3xl bg-[#070d10]/95 backdrop-blur-3xl border border-teal-500/25 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_30px_rgba(20,184,166,0.15)] transition-all duration-200 ease-out ${
          isMobileMenuOpen
            ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
            : "-translate-y-4 opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="p-6 flex flex-col gap-4">
          {/* Header Status inside Card */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="text-xs uppercase font-mono text-zinc-400 tracking-wider">
              Navigation
            </span>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-400 font-medium">Available for hire</span>
            </div>
          </div>

          {/* Links with Fast Tap Feedback & Chevrons (No numbering) */}
          <div className="flex flex-col space-y-1.5 py-1">
            {navlinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`group flex items-center justify-between px-4 py-3 rounded-2xl text-base font-semibold transition-all duration-150 active:scale-[0.98] ${
                    isActive
                      ? "text-teal-300 bg-teal-500/10 border border-teal-500/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
                      : "text-zinc-400 hover:text-white hover:bg-white/[0.04] active:text-white active:bg-white/[0.08] active:border-teal-500/20 border border-transparent"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight
                    size={16}
                    className={`transition-transform duration-150 ${
                      isActive
                        ? "text-teal-400 translate-x-0"
                        : "text-zinc-600 -translate-x-1 group-hover:translate-x-0 group-hover:text-white group-active:translate-x-0 group-active:text-white"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Mobile CTA */}
          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-teal-400 to-emerald-400 text-black font-semibold text-sm shadow-[0_0_20px_rgba(45,212,191,0.35)] active:scale-95 transition-transform duration-150"
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span>Get in Touch</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </>
  );
};