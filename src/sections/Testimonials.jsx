import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Working with the team was a great experience. They understood our requirements quickly and turned our ideas into a clean, modern, and responsive website. The final result was easy to use and looked great across devices.",
    author: "Sonu Kumar",
    role: "",
    avatar: "",
  },
  {
    quote:
      "We needed more than just a website — we needed a web application that could handle our day-to-day operations. The solution was well structured, easy to manage, and tailored to our actual workflow. The attention to detail made a big difference.",
    author: "Prince Kumar",
    role: "",
    avatar: "/Prince.jpeg",
  },
  {
    quote:
      "The development process was smooth from start to finish. Our requirements were understood clearly, changes were handled quickly, and the application turned out exactly the way we wanted. The interface is clean, responsive, and simple for our users.",
    author: "Rupali",
    role: "",
    avatar: "",
  },
  {
    quote:
      "What stood out most was the combination of design and functionality. The website looks professional, but it is also practical and easy to manage. The development work was reliable, and communication throughout the project was excellent.",
    author: "Suraj Kumar",
    role: "",
    avatar: "/Suraj.png",
  },
  {
    quote:
      "From the initial discussion to the final delivery, the experience was professional and straightforward. Our ideas were converted into a working digital solution with a strong focus on usability, performance, and the details that matter to our business.",
    author: "Rahul Kumar",
    role: "",
    avatar: "/Rahul.jpeg",
  },
];

export const Testimonials = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState({});
  const total = testimonials.length;

  const next = () => {
    setActiveIdx((prev) => (prev + 1) % total);
  };

  const previous = () => {
    setActiveIdx((prev) => (prev - 1 + total) % total);
  };

  // Auto-scroll every 3.5 seconds; pauses when cursor is hovered over the carousel
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      next();
    }, 3500);

    return () => clearInterval(interval);
  }, [isHovered]);

  const getInitials = (name) => {
    return name
      .trim()
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  // Determine card placement in 3D space relative to active index
  const getCardStyle = (index) => {
    const diff = (index - activeIdx + total) % total;

    if (diff === 0) {
      // Front & Center card
      return {
        zIndex: 30,
        opacity: 1,
        transform: "translateX(0%) scale(1)",
        filter: "blur(0px)",
        pointerEvents: "auto",
      };
    } else if (diff === 1 || (diff === -(total - 1))) {
      // Back Right card
      return {
        zIndex: 20,
        opacity: 0.6,
        transform: "translateX(45%) scale(0.85) perspective(1000px) rotateY(-10deg)",
        filter: "blur(3px)",
        pointerEvents: "auto",
      };
    } else if (diff === total - 1 || diff === -1) {
      // Back Left card
      return {
        zIndex: 20,
        opacity: 0.6,
        transform: "translateX(-45%) scale(0.85) perspective(1000px) rotateY(10deg)",
        filter: "blur(3px)",
        pointerEvents: "auto",
      };
    } else {
      // Hidden cards behind the scene
      return {
        zIndex: 10,
        opacity: 0,
        transform: "translateX(0%) scale(0.7)",
        filter: "blur(8px)",
        pointerEvents: "none",
      };
    }
  };

  return (
    <section id="testimonials" className="py-28 relative overflow-hidden  text-white select-none">
      {/* Glow backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-400 border border-neutral-800 bg-neutral-900/60 px-4 py-1.5 rounded-full">
            What People Say
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-5 mb-4 text-white">
            Kind words from{" "}
            <span className="font-serif italic font-normal text-primary">
              amazing people.
            </span>
          </h2>
          <p className="text-sm md:text-base text-neutral-400">
            Real feedback from projects we've designed, architected, and deployed.
          </p>
        </div>

        {/* 3D 3-Card Carousel Container */}
        <div
          className="relative max-w-5xl mx-auto h-[460px] sm:h-[400px] flex items-center justify-center"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {testimonials.map((item, idx) => {
            const style = getCardStyle(idx);
            const isCenter = idx === activeIdx;

            return (
              <div
                key={idx}
                onClick={() => setActiveIdx(idx)}
                style={style}
                className="absolute w-[90%] sm:w-[620px] transition-all duration-700 ease-out cursor-pointer"
              >
                <div
                  className={`rounded-3xl p-8 sm:p-10 border transition-all duration-300 ${
                    isCenter
                      ? "bg-neutral-900/90 border-neutral-700/80 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                      : "bg-neutral-900/40 border-neutral-800/60 backdrop-blur-md"
                  }`}
                >
                  {/* Top Quote Icon & Stars */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center">
                      <Quote className="w-5 h-5 text-amber-400" />
                    </div>
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                  </div>

                  {/* Quote Body */}
                  <blockquote className="text-base sm:text-lg text-neutral-200 leading-relaxed font-normal mb-8 line-clamp-4 sm:line-clamp-none">
                    "{item.quote}"
                  </blockquote>

                  {/* Author Information */}
                  <div className="flex items-center gap-4 pt-6 border-t border-neutral-800/80">
                    <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-neutral-700 bg-neutral-800 flex items-center justify-center shrink-0">
                      {item.avatar && !imgError[idx] ? (
                        <img
                          src={item.avatar}
                          alt={item.author}
                          className="w-full h-full object-cover"
                          onError={() => setImgError((prev) => ({ ...prev, [idx]: true }))}
                        />
                      ) : (
                        <span className="font-semibold text-xs tracking-wider text-neutral-300">
                          {getInitials(item.author)}
                        </span>
                      )}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-base">
                        {item.author}
                      </h4>
                      <p className="text-xs text-neutral-400">
                        {item.role || "Client"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls & Pagination */}
        <div className="flex items-center justify-center gap-6 mt-6">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous"
            className="p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 transition-all active:scale-95"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIdx
                    ? "w-8 bg-amber-400"
                    : "w-2 bg-neutral-800 hover:bg-neutral-600"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next"
            className="p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 transition-all active:scale-95"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;