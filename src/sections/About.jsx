import React, { useState, useEffect } from "react";
import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "Optimizing for speed and delivering lightning-fast user experiences.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

export const About = () => {
  // Mobile tap/touch state
  const [activeHighlight, setActiveHighlight] = useState(null);

  // Bahar touch karne par active highlight band ho jaye
  useEffect(() => {
    const handleGlobalTouch = (e) => {
      if (e.target && !e.target.closest(".highlight-card-item")) {
        setActiveHighlight(null);
      }
    };
    window.addEventListener("touchstart", handleGlobalTouch);
    return () => window.removeEventListener("touchstart", handleGlobalTouch);
  }, []);

  return (
    <section id="about" className="py-32 relative flex justify-center w-full overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* left column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-foreground glass border border-primary/40 transition-all duration-300 p-2 rounded-2xl text-xl font-bold tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building the future,{" "}
              <span className="font-serif italic font-normal text-white">
                one component at a time.
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in delay-200">
              <p>
                I'm MD Faizan Alam, a B.Tech Computer Science & Engineering graduate and
                Full Stack Web Developer with a passion for creating meaningful digital
                experiences. I enjoy transforming ideas into responsive, functional, and
                user-friendly web applications.
              </p>

              <p>
                I work across the full development stack, using React and JavaScript for
                modern interfaces and Python, Django, REST APIs, and MySQL for robust
                backend solutions. I focus on writing clean, maintainable code while
                keeping performance, usability, and scalability in mind.
              </p>

              <p>
                Beyond building applications, I continuously explore new technologies,
                improve my problem-solving skills, and take on projects that challenge me
                to learn and grow as a developer. I'm always looking for opportunities to
                build better products and turn complex ideas into simple digital solutions.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My mission is to create digital experiences that are not just
                functional, but truly delightful — products that users love to
                use and developers love to maintain."
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => {
              const isActive = activeHighlight === idx;

              return (
                <div
                  key={idx}
                  onClick={() => setActiveHighlight(isActive ? null : idx)}
                  className={`highlight-card-item glass p-6 rounded-2xl animate-fade-in cursor-pointer select-none
                    transition-all duration-300 ease-out active:scale-[0.98]
                    hover:-translate-y-2 hover:border-primary/40 hover:bg-primary/5 hover:shadow-[0_10px_35px_rgba(32,178,166,0.15)]
                    ${
                      isActive
                        ? "-translate-y-2 border-primary/40 bg-primary/5 shadow-[0_10px_35px_rgba(32,178,166,0.15)]"
                        : "border-white/5"
                    }`}
                  style={{ animationDelay: `${(idx + 1) * 100}ms` }}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300
                      hover:bg-primary/20 ${isActive ? "bg-primary/20" : "bg-primary/10"}`}
                  >
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};