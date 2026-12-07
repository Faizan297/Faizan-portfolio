import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/Button";
import { useState } from "react";
import emailjs from "@emailjs/browser";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "mdfaizan297786@gmail.com",
    href: "mailto:mdfaizan297786@gmail.com",
    copyable: true,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7004547846",
    href: "tel:+917004547846",
    copyable: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India (Open to Remote)",
    href: "#",
    copyable: false,
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Full-Stack Web App",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState(null);
  const [submitStatus, setSubmitStatus] = useState({
    type: null,
    message: "",
  });

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          "Email service is currently unconfigured. Please contact me directly via email."
        );
      }

      const formattedTime = new Date().toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      });

      const templateParams = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        time: formattedTime,
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setSubmitStatus({
        type: "success",
        message:
          "Thank you for reaching out! Your message has been sent directly to my inbox.",
      });
      setFormData({
        name: "",
        email: "",
        subject: "Full-Stack Web App",
        message: "",
      });
    } catch (err) {
      console.error("EmailJS Error:", err);
      setSubmitStatus({
        type: "error",
        message:
          err?.text ||
          err?.message ||
          "Failed to dispatch message. Please use direct email instead.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="pt-20 sm:pt-28 pb-8 relative overflow-hidden bg-background w-full"
    >
      {/* Background glow - bounded to prevent horizontal document overflow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] bg-primary/10 rounded-full blur-[100px] sm:blur-[140px] opacity-70" />
        <div className="absolute -bottom-10 right-0 w-[280px] sm:w-[400px] h-[280px] sm:h-[400px] bg-sky-500/10 rounded-full blur-[100px] sm:blur-[130px] opacity-50" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-6xl w-full">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-xs font-semibold tracking-wider uppercase text-primary">
            Initiate Contact
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
            Let&apos;s build{" "}
            <span className="bg-gradient-to-r from-primary via-sky-400 to-primary bg-clip-text text-transparent italic font-serif font-normal">
              exceptional solutions.
            </span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg font-normal leading-relaxed px-2">
            Have an open engineering role, freelance initiative, or architectural
            challenge? Send an inquiry below.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start w-full">
          {/* Form Card */}
          <div className="lg:col-span-7 bg-card/60 backdrop-blur-xl p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-white/10 shadow-2xl relative w-full">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 w-full">
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold tracking-wide text-foreground uppercase"
                  >
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-surface/80 rounded-xl border border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition text-sm text-foreground placeholder:text-muted-foreground/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="text-xs font-semibold tracking-wide text-foreground uppercase"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-surface/80 rounded-xl border border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition text-sm text-foreground placeholder:text-muted-foreground/60"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="subject"
                  className="text-xs font-semibold tracking-wide text-foreground uppercase"
                >
                  Project Domain / Inquiry Type
                </label>
                <select
                  id="subject"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-surface/80 rounded-xl border border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition text-sm text-foreground"
                >
                  <option value="Responsive Website">
                    Responsive Websites
                  </option>
                  <option value="Full-Stack Web App">
                    Full-Stack Web Application
                  </option>
                  <option value="Backend & API Engineering">
                    Backend Architecture & APIs
                  </option>
                  <option value="Full-Time Role / Hiring">
                    Full-Time Engineering Role
                  </option>
                  <option value="Technical Consultation">
                    Technical Consultation
                  </option>
                  <option value="Other">Other Inquiry</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="message"
                  className="text-xs font-semibold tracking-wide text-foreground uppercase"
                >
                  Project Brief
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  placeholder="Outline your timeline, scope, or current technical stack..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 sm:px-4 sm:py-3 bg-surface/80 rounded-xl border border-border/80 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition text-sm text-foreground placeholder:text-muted-foreground/60 resize-none leading-relaxed"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="w-full py-3 sm:py-3.5 rounded-xl font-medium tracking-wide shadow-lg shadow-primary/20 hover:shadow-primary/30 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Inquiry</span>
                    <Send className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Button>

              {submitStatus.type && (
                <div
                  className={`flex items-start gap-3 p-3.5 sm:p-4 rounded-xl border text-sm transition-all animate-fade-in ${
                    submitStatus.type === "success"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      : "bg-rose-500/10 border-rose-500/30 text-rose-400"
                  }`}
                >
                  {submitStatus.type === "success" ? (
                    <CheckCircle className="w-5 h-5 shrink-0 mt-0.5 text-emerald-400" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
                  )}
                  <p className="leading-snug break-words">
                    {submitStatus.message}
                  </p>
                </div>
              )}
            </form>
          </div>

          {/* Right Rail */}
          <div className="lg:col-span-5 space-y-6 w-full min-w-0">
            {/* Status Badge */}
            <div className="bg-card/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-white/10 shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
                </span>
                <span className="text-sm font-semibold tracking-wide text-foreground">
                  Available for Hire & Contracts
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed pl-6">
                Active for software engineering opportunities, product design,
                and architectural consults. Typical response within 24 hours.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="bg-card/60 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-5 sm:p-7 border border-white/10 shadow-lg space-y-4 w-full">
              <h3 className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-muted-foreground">
                Direct Channels
              </h3>

              <div className="space-y-3 w-full">
                {contactInfo.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 sm:p-3.5 rounded-2xl bg-surface/50 border border-white/5 hover:border-primary/30 transition-all group w-full min-w-0"
                  >
                    <a
                      href={item.href}
                      className="flex items-center gap-3 min-w-0 flex-1 mr-2"
                    >
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                        <item.icon className="w-4 h-4 text-primary shrink-0" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] text-muted-foreground uppercase tracking-wider">
                          {item.label}
                        </div>
                        <div className="text-xs sm:text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                          {item.value}
                        </div>
                      </div>
                    </a>

                    <div className="flex items-center gap-0.5 shrink-0">
                      {item.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(item.value, item.label)}
                          className="p-1.5 sm:p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 active:scale-90 transition-all"
                          title={`Copy ${item.label}`}
                          aria-label={`Copy ${item.label}`}
                        >
                          {copiedField === item.label ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      )}
                      {item.href !== "#" && (
                        <a
                          href={item.href}
                          className="p-1.5 sm:p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 active:scale-90 transition-all"
                          title="Open link"
                          aria-label="Open link"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bar - Corner Ends */}
      <div className="mt-14 sm:mt-20 pt-6 border-t border-white/10 px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-muted-foreground w-full">
        <p className="tracking-wide text-center sm:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="text-foreground font-medium">MD Faizan Alam</span>. All
          rights reserved.
        </p>
        <p className="tracking-wide text-center sm:text-right">
          Designed &amp; Engineered by{" "}
          <span className="text-foreground font-medium">MD Faizan Alam</span>
        </p>
      </div>
    </section>
  );
};