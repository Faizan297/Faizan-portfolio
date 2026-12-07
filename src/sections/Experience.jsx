import React, { useEffect, useRef, useState } from "react";

const experiences = [
  {
    period: "2026 - Present",
    role: "Full Stack Web Developer",
    company: "Rays EduTech Pvt Ltd.",
    description:
      "Working as a Full Stack Web Developer, developing and maintaining web applications using React, Django, and MySQL. Responsible for building responsive interfaces, developing REST APIs, implementing business logic, database integration, and maintaining web applications.",
    responsibilities: [
      "Developing responsive and user-friendly web applications",
      "Building REST APIs using Django REST Framework",
      "Implementing CRUD operations and application business logic",
      "Designing and managing MySQL databases",
      "Integrating frontend applications with backend APIs",
      "Debugging, optimizing, and maintaining web applications",
    ],
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Python",
      "Django",
      "Django REST Framework",
      "MySQL",
      "Git",
      "GitHub",
    ],
    current: true,
  },
  {
    period: "08-2023 - 10-2023",
    role: "Robotics Intern",
    company: "Learn & Build",
    description:
      "Completed a Robotics Internship focused on practical exposure to robotics concepts, electronic components, programming, sensors, and basic automation. Gained hands-on experience understanding the interaction between hardware and software.",
    responsibilities: [
      "Worked with basic robotics and automation concepts",
      "Learned about sensors, electronic components, and actuators",
      "Worked with microcontrollers and hardware interfacing",
      "Implemented basic programming logic for robotic systems",
      "Performed hands-on testing and troubleshooting",
      "Gained practical understanding of hardware-software integration",
    ],
    technologies: [
      "Arduino",
      "C/C++",
      "Sensors",
      "Microcontrollers",
      "Electronics",
      "Robotics",
    ],
    current: false,
  },
];

// Single Item Wrapper that animates every time it enters the viewport
const ExperienceItem = ({ exp, idx }) => {
  const [isVisible, setIsVisible] = useState(false);
  const itemRef = useRef(null);
  const isEven = idx % 2 === 0;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Jab view me aaye tab visible true, jab bahar nikal jaye tab wapas false
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    const currentRef = itemRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={itemRef}
      className={`
        relative grid grid-cols-1 md:grid-cols-2 gap-8 items-start
        transition-all duration-700 ease-out transform
        ${
          isVisible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-16 scale-95 pointer-events-none"
        }
      `}
    >
      {/* Timeline Glowing Node */}
      <div
        className={`
          absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full
          bg-background border-2 border-primary
          shadow-[0_0_12px_rgba(var(--primary-rgb,32,178,166),0.8)]
          z-20 flex items-center justify-center transition-all duration-500 delay-150
          ${isVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"}
        `}
      >
        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
        {exp.current && (
          <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
        )}
      </div>

      {/* Experience Content Card */}
      <div
        className={`
          pl-10 md:pl-0 w-full
          ${
            isEven
              ? "md:pr-12 md:text-left"
              : "md:col-start-2 md:pl-12 md:text-left"
          }
        `}
      >
        <div
          className="
            group relative p-6 sm:p-8 rounded-2xl border border-border/60 bg-card/40
            hover:bg-card/70 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1
            hover:border-primary/40 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.5)]
          "
        >
          {/* Hover Glow Accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] pointer-events-none transition-opacity group-hover:opacity-100 opacity-0 duration-500" />

          {/* Header Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="inline-flex items-center text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              {exp.period}
            </span>

            {exp.current && (
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Active Position
              </span>
            )}
          </div>

          {/* Role & Company */}
          <h3 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
            {exp.role}
          </h3>
          <p className="text-sm font-medium text-muted-foreground/90 mt-1">
            {exp.company}
          </p>

          {/* Description */}
          <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
            {exp.description}
          </p>

          {/* Responsibilities */}
          <div className="mt-6 pt-5 border-t border-border/50">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/80 mb-3">
              Key Deliverables
            </h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {exp.responsibilities.map((item, responsibilityIdx) => (
                <li
                  key={responsibilityIdx}
                  className="flex items-start gap-2.5 text-left"
                >
                  <span className="text-primary mt-1 text-xs select-none">
                    ✦
                  </span>
                  <span className="leading-snug text-muted-foreground/90">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div className="mt-6 pt-5 border-t border-border/50">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/80 mb-3">
              Stack & Tools
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {exp.technologies.map((tech, techIdx) => (
                <span
                  key={techIdx}
                  className="
                    px-2.5 py-1 text-xs rounded-md font-medium bg-secondary/40
                    text-muted-foreground border border-border/70 group-hover:border-primary/20
                    group-hover:text-foreground hover:!border-primary/60 hover:!text-primary
                    transition-all duration-200
                  "
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Experience = () => {
  return (
    <section 
      id="experience"
      className="pt-12 md:py-36 relative overflow-hidden bg-background selection:bg-primary/20 selection:text-primary"
    >
      {/* Background Lighting & Grid Accent */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-primary/10 rounded-full blur-[130px] opacity-70" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-6xl">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto md:mx-0 mb-20 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold tracking-widest uppercase mb-4 shadow-sm backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Career Journey
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15]">
            Experience that{" "}
            <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary/80 to-foreground">
              speaks volumes.
            </span>
          </h2>

          <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
            A journey through my professional growth, from hands-on robotics
            engineering to engineering scalable, production-grade full-stack web
            applications.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Central Connecting Gradient Line */}
          <div
            aria-hidden="true"
            className="
              absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px]
              bg-gradient-to-b from-primary via-primary/40 to-transparent
              md:-translate-x-1/2 shadow-[0_0_15px_rgba(var(--primary-rgb,32,178,166),0.6)]
            "
          />

          {/* Timeline Items */}
          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, idx) => (
              <ExperienceItem key={idx} exp={exp} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};