import React, { useState, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const projects = [
  {
    title: "TestDarpan",
    description:
        "A comprehensive online examination platform designed to streamline the student assessment journey, featuring test series, live examinations, student enrollment, question management, automated result processing, performance tracking, leaderboards, and automated email notifications and reminders.",  
    image: "/testdarpan.png",
    tags: ["HTML", "CSS", "JavaScript", "Python", "Django", "Django REST Framework", "MySQL","API"],
    link: "https://testdarpan.com/",
    github: "#",
  },
  {
    title: "PatnaCab",
    description:
      "A modern digital platform for Patna Cab Service, designed to simplify cab booking and service discovery with an intuitive interface, responsive design, clear service information, and a seamless customer experience.",
    image: "/patnacab.png",
    tags: ["HTML", "CSS", "JavaScript"],
    link: "#",
    github: "#",
  },
  {
    title: "Collegesewa",
    description:
      "A modern education discovery platform built to simplify the student journey by providing structured information about colleges, universities, courses, programs, fees, and eligibility in an intuitive and responsive experience.",
    image: "/collegesewa.png",
    tags: ["React", "CSS", "JavaScript"],
    link: "#",
    github: "#",
  },
  {
    title: "PatnaCab Dashboard",
    description:
      "Developed a responsive cab management dashboard with structured data management, administrative workflows, and an intuitive UI to efficiently manage customers, vehicles, bookings, and operational activities",
    image: "/patnacab-dashboard.png",
    tags: ["Python", "Django", "JavaScript", "MySQL"],
    link: "#",
    github: "#",
  },
  {
    title: "Collegesewa Dashboard",
    description:
      "Developed an education management platform with a feature-rich admin dashboard, implementing CRUD operations, API integrations, role-based access control, permissions management, and structured management of academic institutions and programs.",
    image: "/collegesewa-dashboard.png",
    tags: ["Python", "Django", "Django REST Framework", "JavaScript"],
    link: "#",
    github: "#",
  },
];

export const Project = () => {
  // Mobile tap/touch state
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);

  // Bahar touch karne par active card reset ho jaye
  useEffect(() => {
    const handleGlobalTouch = (e) => {
      if (e.target && !e.target.closest(".project-card-item")) {
        setActiveProjectIndex(null);
      }
    };
    window.addEventListener("touchstart", handleGlobalTouch);
    return () => window.removeEventListener("touchstart", handleGlobalTouch);
  }, []);

  return (
    <section id="project" className="py-20 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        {/* Section header */}
        <div className="text-center mx-auto max-w-2xl mb-12">
          <span className="inline-block text-secondary-foreground text-xs font-medium tracking-wider uppercase animate-fade-in border border-white/10 px-3 py-1 rounded-full bg-white/[0.03]">
            Featured Work
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that{" "}
            <span className="font-serif italic font-normal text-white mx-1.5">
              make an impact.
            </span>
          </h2>
          <p className="text-muted-foreground text-sm animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project, idx) => {
            const isActive = activeProjectIndex === idx;

            return (
              <div
                key={idx}
                onClick={() => setActiveProjectIndex(isActive ? null : idx)}
                className={`project-card-item group rounded-xl overflow-hidden animate-fade-in md:row-span-1 border bg-card transition-all duration-300 flex flex-col justify-between cursor-pointer select-none
                  hover:border-white/20 hover:-translate-y-1 hover:shadow-xl
                  ${
                    isActive
                      ? "border-white/30 -translate-y-1 shadow-2xl ring-1 ring-primary/20"
                      : "border-white/10"
                  }`}
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div>
                  {/* Browser / Frame Header */}
                  <div className="px-3.5 py-2 bg-black/25 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500/50" />
                      <span className="w-2 h-2 rounded-full bg-yellow-500/50" />
                      <span className="w-2 h-2 rounded-full bg-emerald-500/50" />
                    </div>
                    <span className="text-[10px] font-mono text-muted-foreground/60 tracking-wider">
                      {project.title.toLowerCase().replace(/\s+/g, "-")}.app
                    </span>
                    <div className="w-6" />
                  </div>

                  {/* Compact Image Container */}
                  <div className="relative overflow-hidden aspect-[21/9] bg-black/40">
                    <img
                      src={project.image}
                      alt={project.title}
                      className={`w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105 ${
                        isActive ? "scale-105" : ""
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent opacity-60 pointer-events-none" />

                    {/* Overlay Links: Active on tap or on hover */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center gap-2.5 transition-opacity duration-200 bg-black/50 ${
                        isActive
                          ? "opacity-100 pointer-events-auto"
                          : "opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto"
                      }`}
                    >
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="px-3 py-1.5 rounded-full bg-white text-black hover:bg-neutral-200 transition-colors flex items-center gap-1.5 text-xs font-semibold shadow-md active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded-full bg-neutral-800 text-white hover:bg-neutral-700 transition-colors shadow-md border border-white/10 active:scale-95"
                        aria-label="View source on GitHub"
                      >
                        <FaGithub className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3
                        className={`text-base font-semibold transition-colors group-hover:text-primary ${
                          isActive ? "text-primary" : ""
                        }`}
                      >
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className={`w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 ${
                          isActive ? "text-primary translate-x-0.5 -translate-y-0.5" : ""
                        }`}
                      />
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Tag Badges */}
                <div className="px-4 pb-4">
                  <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-white/5">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[11px] px-2 py-0.5 rounded bg-white/[0.04] text-muted-foreground border border-white/5 font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View ALL CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};