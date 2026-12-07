import React, { useState, useEffect, useMemo } from "react";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import {
  FaGithub,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaDocker,
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";
import { SiTailwindcss, SiDjango, SiMysql, SiRedux } from "react-icons/si";
import { Button } from "../components/Button";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const skills = [
  { name: "React", icon: FaReact, color: "#61DAFB", glow: "rgba(97, 218, 251, 0.4)" },
  { name: "JavaScript", icon: FaJs, color: "#F7DF1E", glow: "rgba(247, 223, 30, 0.4)" },
  { name: "Python", icon: FaPython, color: "#3776AB", glow: "rgba(55, 118, 171, 0.4)" },
  { name: "Django", icon: SiDjango, color: "#44B78B", glow: "rgba(68, 183, 139, 0.5)" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8", glow: "rgba(56, 189, 248, 0.4)" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1", glow: "rgba(68, 121, 161, 0.4)" },
  { name: "Docker", icon: FaDocker, color: "#2496ED", glow: "rgba(36, 150, 237, 0.4)" },
  { name: "Redux", icon: SiRedux, color: "#764ABC", glow: "rgba(118, 74, 188, 0.4)" },
  { name: "HTML5", icon: FaHtml5, color: "#E34F26", glow: "rgba(227, 79, 38, 0.4)" },
  { name: "CSS3", icon: FaCss3Alt, color: "#1572B6", glow: "rgba(21, 114, 182, 0.4)" },
  { name: "GitHub", icon: FaGithub, color: "#F0F6FC", glow: "rgba(240, 246, 252, 0.3)" },
];

export const Hero = () => {
  // Subtle ambient particles
  const particles = useMemo(() => {
    return Array.from({ length: 24 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: Math.random() > 0.6 ? "w-1.5 h-1.5" : "w-1 h-1",
      duration: `${18 + Math.random() * 22}s`,
      delay: `${Math.random() * 5}s`,
    }));
  }, []);

  // Typewriter effect state & logic
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const fullWord = "experiences.";

  // Active skill index for mobile tap/touch
  const [activeSkillIndex, setActiveSkillIndex] = useState(null);

  // Track scroll position to auto-hide scroll indicator
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollIndicator(window.scrollY < 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (id === "about") {
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleGlobalTouch = (e) => {
      if (e.target && !e.target.closest(".skill-card-item")) {
        setActiveSkillIndex(null);
      }
    };
    window.addEventListener("touchstart", handleGlobalTouch);
    return () => window.removeEventListener("touchstart", handleGlobalTouch);
  }, []);

  useEffect(() => {
    const typingSpeed = isDeleting ? 75 : 140;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (displayText.length < fullWord.length) {
          setDisplayText(fullWord.slice(0, displayText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        if (displayText.length > 0) {
          setDisplayText(fullWord.slice(0, displayText.length - 1));
        } else {
          setIsDeleting(false);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting]);

  return (
    <section className="relative min-h-screen flex items-center justify-center w-full overflow-hidden">
      <style>{`
        @keyframes marqueeSeamless {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes cursorBlink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .marquee-infinite {
          display: flex;
          width: max-content;
          animation: marqueeSeamless 65s linear infinite;
        }
        .marquee-infinite:hover {
          animation-play-state: paused;
        }
        .typewriter-cursor {
          display: inline;
          margin-left: 3px;
          animation: cursorBlink 0.9s infinite;
        }
        .hero-dot-grid {
          background-image: radial-gradient(rgba(32, 178, 166, 0.16) 1px, transparent 1px);
          background-size: 28px 28px;
        }
      `}</style>

      {/* Layered Studio Background */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/hero-bg.jpg"
          alt="hero_img"
          className="w-full h-full object-cover opacity-25 scale-105"
        />
        {/* Subtle architectural dot matrix */}
        <div className="absolute inset-0 hero-dot-grid opacity-50 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]" />
        {/* Top-left ambient turquoise spotlight */}
        <div className="absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full bg-primary/15 blur-[130px]" />
        {/* Bottom-right subtle depth glow */}
        <div className="absolute top-1/3 -right-24 w-[440px] h-[440px] rounded-full bg-emerald-500/10 blur-[130px]" />
        {/* Vignette fade into page background */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/85 to-background" />
      </div>

      {/* Floating ambient particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <div
            key={i}
            className={`absolute ${p.size} rounded-full opacity-45`}
            style={{
              backgroundColor: "#20B2A6",
              left: p.left,
              top: p.top,
              animation: `slow-drift ${p.duration} ease-in-out infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="w-full max-w-7xl mx-auto px-6 pt-32 pb-24 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Intro & Actions (7 cols on large screens) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Role Pill */}
            <div className="animate-fade-in">
              <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.03] border border-primary/25 backdrop-blur-md text-xs sm:text-sm font-medium tracking-wide text-primary shadow-[0_0_25px_rgba(32,178,166,0.12)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                Software Engineer • Full Stack Web Developer
              </span>
            </div>

            {/* Headline & Bio */}
            <div className="space-y-5">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold tracking-tight leading-[1.1] animate-fade-in animation-delay-100">
                Turning ideas
                <span className="bg-gradient-to-r from-primary via-teal-300 to-emerald-400 bg-clip-text text-transparent glow-text ml-2.5 inline-block">
                  into digital
                </span>
                <br />
                <span className="font-serif italic font-normal text-white/95 inline-flex items-baseline whitespace-nowrap mt-1">
                  {displayText}
                  <span className="typewriter-cursor text-primary font-sans font-light">|</span>
                </span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground/90 leading-relaxed max-w-xl animate-fade-in animation-delay-200">
                I&apos;m <span className="text-white font-medium">MD Faizan Alam</span>, a B.Tech
                Computer Science &amp; Engineering graduate and Full Stack Web Developer. I
                architect responsive, scalable, and user-focused web applications with{" "}
                <span className="text-white/90">React</span>,{" "}
                <span className="text-white/90">JavaScript</span>,{" "}
                <span className="text-white/90">Python</span>, and{" "}
                <span className="text-white/90">Django</span>.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1 animate-fade-in animation-delay-300">
              <Button
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="shadow-[0_10px_30px_-10px_rgba(32,178,166,0.5)] hover:shadow-[0_14px_34px_-8px_rgba(32,178,166,0.65)] transition-all duration-300"
              >
                Contact Me <ArrowRight className="w-4 h-4 ml-2 inline-block" />
              </Button>

              <a href="/cv.pdf" download="MD_Faizan_Alam_CV.pdf" className="inline-block">
                <AnimatedBorderButton>
                  <Download className="w-4 h-4" />
                  Download CV
                </AnimatedBorderButton>
              </a>
            </div>

            {/* Social Strip with Divider */}
            <div className="pt-2 flex flex-wrap items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground/80">
                Connect
              </span>
              <span className="h-px w-6 bg-white/15" />
              <div className="flex items-center gap-2.5">
                {[
                  { icon: FaGithub, href: "https://github.com/Faizan297", label: "GitHub" },
                  {
                    icon: FaLinkedin,
                    href: "https://www.linkedin.com/in/md-faizan-alam-486852258",
                    label: "LinkedIn",
                  },
                  {
                    icon: FaInstagram,
                    href: "https://www.instagram.com/mdfaizan297/",
                    label: "Instagram",
                  },
                  { icon: FaFacebook, href: "#", label: "Facebook" },
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="p-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 hover:-translate-y-0.5 transition-all duration-300"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Profile Frame (5 cols on large screens) */}
          <div className="lg:col-span-5 relative animate-fade-in animation-delay-300">
            <div className="relative max-w-[330px] sm:max-w-[360px] mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/profile-photo.png"
                  alt="MD Faizan Alam"
                  className="w-full aspect-[4/5] object-cover object-top rounded-2xl"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-2.5 animate-float">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs sm:text-sm font-medium">Available for work</span>
                  </div>
                </div>

                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-2.5 animate-float animation-delay-500">
                  <div className="text-xl font-bold text-primary">Software</div>
                  <div className="text-[11px] text-muted-foreground">Engineer</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Continuous Horizontal Tech Stack Marquee */}
        <div className="mt-24 animate-fade-in animation-delay-600">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">
              Core Tech Stack
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
          </div>

          {/* Masked Horizontal Rail */}
          <div className="relative w-full overflow-hidden rounded-2xl bg-white/[0.015] border border-white/[0.06] [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] py-9">
            <div className="marquee-infinite flex gap-5 items-center">
              {[...skills, ...skills, ...skills, ...skills].map((skill, idx) => {
                const Icon = skill.icon;
                const isActive = activeSkillIndex === idx;

                return (
                  <div
                    key={idx}
                    onClick={() => setActiveSkillIndex(isActive ? null : idx)}
                    className="skill-card-item group relative flex items-center justify-center cursor-pointer flex-shrink-0 select-none"
                    style={{
                      perspective: "1000px",
                    }}
                  >
                    {/* Dedicated Brand Glow */}
                    <div
                      className={`absolute -inset-1 rounded-2xl blur-lg pointer-events-none transition-opacity duration-300 ${
                        isActive ? "opacity-90" : "opacity-15 group-hover:opacity-90"
                      }`}
                      style={{ background: skill.glow }}
                    />

                    {/* Top Tooltip */}
                    <div
                      className={`absolute -top-10 z-30 pointer-events-none flex flex-col items-center transition-all duration-200 ${
                        isActive
                          ? "opacity-100 translate-y-0"
                          : "opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0"
                      }`}
                    >
                      <span className="text-[11px] font-medium tracking-wide text-white bg-slate-950/95 border border-white/20 px-2.5 py-1 rounded-md shadow-2xl whitespace-nowrap">
                        {skill.name}
                      </span>
                      <div className="w-1.5 h-1.5 bg-slate-950 border-r border-b border-white/20 rotate-45 -mt-1" />
                    </div>

                    {/* 3D Glass Squircle Card */}
                    <div
                      className={`relative w-14 h-14 rounded-2xl bg-white/[0.04] border backdrop-blur-xl flex items-center justify-center transition-all duration-300 transform-gpu ${
                        isActive
                          ? "scale-110 -translate-y-1 border-white/30 shadow-[0_12px_28px_rgba(0,0,0,0.6)]"
                          : "border-white/10 group-hover:scale-110 group-hover:-translate-y-1 group-hover:border-white/30 shadow-[0_8px_20px_rgba(0,0,0,0.45)] group-hover:shadow-[0_12px_28px_rgba(0,0,0,0.6)]"
                      }`}
                      style={{
                        transformStyle: "preserve-3d",
                      }}
                    >
                      {/* Top Specular Bevel Highlight */}
                      <div className="absolute inset-x-2 top-1 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none" />

                      {/* Full-Color Brand Icon */}
                      <Icon
                        className={`w-7 h-7 transition-transform duration-300 drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] ${
                          isActive ? "scale-110" : "group-hover:scale-110"
                        }`}
                        style={{ color: skill.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Functional Smooth-Scroll Down Indicator */}
      <div
        className={`absolute bottom-5 left-1/2 -translate-x-1/2 z-20 transition-all duration-300 ${
          showScrollIndicator
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-3 pointer-events-none"
        }`}
      >
        <button
          type="button"
          onClick={() => scrollToSection("about")}
          aria-label="Scroll to About section"
          className="group flex flex-col items-center gap-1 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-primary/40 backdrop-blur-md text-muted-foreground hover:text-primary transition-all duration-300 cursor-pointer"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.25em]">
            Explore
          </span>
          <ChevronDown className="w-4 h-4 text-primary animate-bounce" />
        </button>
      </div>
    </section>
  );
};