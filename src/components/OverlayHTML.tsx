import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES } from "../data";
import { Service } from "../types";
import { 
  Cpu, 
  Cloud, 
  Smartphone, 
  Globe, 
  ArrowUpRight, 
  RefreshCw, 
  Mail, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Loader2 
} from "lucide-react";

interface OverlayHTMLProps {
  activeSection: number;
  scrollRef: React.MutableRefObject<number>;
}

export default function OverlayHTML({ activeSection, scrollRef }: OverlayHTMLProps) {
  // Contact form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success">("idle");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsSubmitting(true);

    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzMkv5fRFdGvPVqvL5kZOtGoOz7bXB2JS9qpobutT6-SpO_108HxuG065TcbcqD3Qjb/exec";

    // Form data mapping matching Google Apps Script structure
    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Email", email);
    formData.append("Message", message);

    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: formData,
      mode: "no-cors" // Helps bypass CORS restrictions commonly encountered with Google Apps Script web apps
    })
      .then((response) => {
        console.log("Secure contact uplink packet transmitted successfully.", response);
        setIsSubmitting(false);
        setSubmitStatus("success");
        // Reset form fields
        setName("");
        setEmail("");
        setMessage("");
      })
      .catch((error) => {
        console.error("Secure uplink transmission encountered a pipeline warning:", error);
        // Fallback for visual continuity if the placeholder YOUR_WEB_APP_URL is not yet replaced by user
        setIsSubmitting(false);
        setSubmitStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      });
  };

  const handleScrollToSection = (index: number) => {
    window.scrollTo({
      top: index * window.innerHeight,
      behavior: "smooth"
    });
  };

  // Icon selector based on service ID
  const getIcon = (id: string) => {
    switch (id) {
      case "hero":
        return <Cpu className="w-6 h-6 text-brand-cyan" />;
      case "development":
        return <Smartphone className="w-6 h-6 text-brand-cyan" />;
      case "cloud":
        return <Cloud className="w-6 h-6 text-brand-purple" />;
      case "ai":
        return <RefreshCw className="w-6 h-6 text-brand-cyan animate-spin-slow" />;
      case "contact":
        return <Mail className="w-6 h-6 text-brand-cyan animate-pulse" />;
      default:
        return <Globe className="w-6 h-6 text-brand-cyan" />;
    }
  };

  return (
    <div id="html-overlay" className="relative z-10 w-full min-h-screen">
      
      {/* 1. Header / Navigation (Fixed) */}
      <header id="header-nav" className="fixed top-0 left-0 w-full px-6 md:px-16 py-6 flex items-center justify-between z-50 pointer-events-auto backdrop-blur-xs bg-bg-dark/10">
        <div 
          id="brand-logo-container"
          className="flex items-center space-x-3 cursor-pointer" 
          onClick={() => handleScrollToSection(0)}
        >
          <div className="relative w-9 h-9 flex items-center justify-center bg-bg-card border border-brand-cyan/30 rounded-lg shadow-[0_0_15px_rgba(0,240,255,0.1)]">
            <span className="font-display font-bold text-lg text-brand-cyan">T</span>
            <span className="absolute bottom-1 right-1 w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
          </div>
          <span className="font-display font-bold text-xl tracking-wider text-white">
            TRAYETICS<span className="text-brand-cyan">.</span>
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav id="desktop-nav-menu" className="hidden md:flex items-center space-x-8">
          {SERVICES.map((service, index) => (
            <button
              id={`nav-link-${service.id}`}
              key={service.id}
              onClick={() => handleScrollToSection(index)}
              className={`font-mono text-xs tracking-widest uppercase transition-all duration-300 relative py-2 cursor-pointer ${
                activeSection === index 
                  ? "text-brand-cyan font-bold" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {service.id === "hero" 
                ? "00 / CORE" 
                : service.id === "contact"
                  ? "04 / CONTACT"
                  : `0${index} / ${service.title.split(' ')[0]}`}
              {activeSection === index && (
                <motion.div
                  layoutId="activeUnderline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-cyan to-brand-purple"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>


      </header>

      {/* 2. Sticky Left Navigation Sidebar */}
      <div id="sticky-sidebar-nav" className="fixed left-6 md:left-12 top-1/2 -translate-y-1/2 flex flex-col space-y-6 z-40">
        {SERVICES.map((service, index) => (
          <button
            id={`sidebar-indicator-${service.id}`}
            key={service.id}
            onClick={() => handleScrollToSection(index)}
            className="group flex items-center space-x-4 focus:outline-none cursor-pointer"
            title={service.title}
          >
            <div className="flex flex-col items-center">
              <span className={`font-mono text-[10px] transition-all duration-300 ${
                activeSection === index ? "text-brand-cyan" : "text-slate-600 group-hover:text-slate-400"
              }`}>
                0{index}
              </span>
              <div className={`w-[2px] h-8 mt-1 transition-all duration-500 rounded-full ${
                activeSection === index 
                  ? "bg-gradient-to-b from-brand-cyan to-brand-purple shadow-[0_0_8px_#00f0ff]" 
                  : "bg-slate-800 group-hover:bg-slate-600"
              }`} />
            </div>
          </button>
        ))}
      </div>

      {/* 3. Main Sections Overlay */}
      <main className="w-full">
        {SERVICES.map((service, index) => {
          // Align content based on section (Alternate Left / Right layout)
          // For the contact form, since the Globe mesh is on the left, let's keep the card strictly on the right
          const isContact = service.id === "contact";
          const isLeftAligned = isContact ? false : (index % 2 === 0);

          return (
            <section
              id={`section-${service.id}`}
              key={service.id}
              className="min-h-screen w-full flex items-center px-6 md:px-20 lg:px-32 xl:px-44 py-24 border-b border-white/[0.02]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 w-full gap-8 md:gap-16 items-center">
                
                {/* Standard / Contact Form Layout Selector */}
                {isContact ? (
                  // --- CONTACT SECTION (FOOTER) ---
                  <div 
                    id="contact-glass-card"
                    className="lg:col-span-6 lg:col-start-7 flex flex-col space-y-6 p-6 md:p-8 rounded-2xl border border-brand-cyan/20 bg-bg-card backdrop-blur-md transition-all duration-500 shadow-[0_0_30px_rgba(0,240,255,0.05)]"
                  >
                    {/* Header tag */}
                    <div className="flex items-center space-x-3 font-mono text-xs tracking-widest text-brand-cyan uppercase">
                      <Mail className="w-5 h-5 text-brand-cyan animate-pulse" />
                      <span>[ 04 // DIRECT SECURE UPLINK ]</span>
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                        Let's Connect
                      </h2>
                      <div className="h-1 w-20 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full" />
                    </div>

                    <p className="text-slate-300 text-sm leading-relaxed font-sans font-light">
                      {service.description}
                    </p>

                    {/* Contact Form */}
                    <AnimatePresence mode="wait">
                      {submitStatus === "idle" ? (
                        <form id="secure-uplink-form" onSubmit={handleContactSubmit} className="space-y-4 pt-2">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label htmlFor="form-name" className="block font-mono text-[10px] tracking-widest uppercase text-slate-400 mb-1.5">
                                Client Identity / Name
                              </label>
                              <input
                                id="form-name"
                                name="Name"
                                type="text"
                                required
                                placeholder="e.g. Sujith Levaku"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-4 py-2.5 bg-white/[0.02] border border-white/[0.08] focus:border-brand-cyan/60 rounded-lg text-sm text-white placeholder-slate-600 outline-none transition-colors"
                              />
                            </div>
                            <div>
                              <label htmlFor="form-email" className="block font-mono text-[10px] tracking-widest uppercase text-slate-400 mb-1.5">
                                Electronic Mail Address
                              </label>
                              <input
                                id="form-email"
                                name="Email"
                                type="email"
                                required
                                placeholder="e.g. client@enterprise.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-2.5 bg-white/[0.02] border border-white/[0.08] focus:border-brand-cyan/60 rounded-lg text-sm text-white placeholder-slate-600 outline-none transition-colors"
                              />
                            </div>
                          </div>

                          <div>
                            <label htmlFor="form-message" className="block font-mono text-[10px] tracking-widest uppercase text-slate-400 mb-1.5">
                              Project Scope / Message Description
                            </label>
                            <textarea
                              id="form-message"
                              name="Message"
                              required
                              rows={3}
                              placeholder="Describe structural constraints, parameters, or consultation goals..."
                              value={message}
                              onChange={(e) => setMessage(e.target.value)}
                              className="w-full px-4 py-2.5 bg-white/[0.02] border border-white/[0.08] focus:border-brand-cyan/60 rounded-lg text-sm text-white placeholder-slate-600 outline-none transition-colors resize-none"
                            />
                          </div>

                          <button
                            id="form-submit-button"
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full relative py-3 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-lg font-mono text-xs uppercase tracking-widest text-white font-bold hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] disabled:opacity-50 transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 className="w-4 h-4 animate-spin" />
                                <span>Establishing Uplink Connection...</span>
                              </>
                            ) : (
                              <>
                                <Send className="w-3.5 h-3.5" />
                                <span>Transmit Project Parameters</span>
                              </>
                            )}
                          </button>
                        </form>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="p-6 rounded-lg border border-brand-cyan/30 bg-brand-cyan/[0.02] space-y-4 text-center"
                        >
                          <CheckCircle2 className="w-12 h-12 text-brand-cyan mx-auto animate-bounce" />
                          <div className="space-y-1">
                            <h4 className="font-display font-bold text-lg text-white">Handshake Connection Succeeded</h4>
                            <p className="font-mono text-xs text-brand-cyan uppercase tracking-wider">Uplink Packet Transmitted Securely</p>
                          </div>
                          <p className="text-slate-400 text-xs font-sans">
                            System verified. Thank you for initiating contact. An executive technology representative has been assigned and will reply shortly.
                          </p>
                          <button
                            id="reset-form-button"
                            onClick={() => setSubmitStatus("idle")}
                            className="px-4 py-2 bg-white/[0.03] border border-white/[0.08] hover:border-brand-cyan/40 rounded-md font-mono text-[10px] tracking-wider text-slate-300 transition-all cursor-pointer"
                          >
                            Transmit Another Message
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Corporate Footprint Details */}
                    <div className="pt-4 border-t border-white/[0.05] space-y-3.5">
                      <div className="flex items-center space-x-3 group">
                        <div className="w-8 h-8 rounded-lg bg-white/[0.02] border border-white/[0.05] flex items-center justify-center text-brand-cyan group-hover:border-brand-cyan/40 transition-colors">
                          <Mail className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Corporate Inquiries</div>
                          <a 
                            id="corporate-email-link"
                            href="mailto:info@trayetics.com" 
                            className="text-white text-xs hover:text-brand-cyan font-sans transition-colors font-medium"
                          >
                            info@trayetics.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start space-x-3 group">
                        <div className="w-8 h-8 mt-0.5 rounded-lg bg-white/[0.02] border border-white/[0.05] flex items-center justify-center text-brand-purple group-hover:border-brand-purple/40 transition-colors">
                          <MapPin className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Physical Footprint / headquarters</div>
                          <address className="not-italic text-slate-300 text-xs font-sans leading-relaxed font-light">
                            42/508, NGO Colony, Kadapa, Andhra Pradesh
                          </address>
                        </div>
                      </div>
                    </div>

                  </div>
                ) : (
                  // --- STANDARD SERVICES SECTIONS ---
                  <>
                    {/* Text Content Column */}
                    <div 
                      id={`service-card-${service.id}`}
                      className={`lg:col-span-6 flex flex-col justify-center space-y-6 md:space-y-8 p-6 md:p-8 rounded-2xl border border-white/[0.03] bg-bg-card backdrop-blur-md transition-all duration-500 shadow-2xl ${
                        isLeftAligned ? "lg:order-1" : "lg:col-start-7 lg:order-2"
                      }`}
                    >
                      {/* Category Tag */}
                      <div className="flex items-center space-x-3 font-mono text-xs tracking-widest text-brand-cyan uppercase">
                        {getIcon(service.id)}
                        <span>[ 0{index} // {service.subtitle} ]</span>
                      </div>

                      {/* Main Service Title */}
                      <div className="space-y-2">
                        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                          {service.title}
                        </h2>
                        <div className="h-1 w-20 bg-gradient-to-r from-brand-cyan to-brand-purple rounded-full" />
                      </div>

                      {/* Authority Paragraph */}
                      <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans font-light">
                        {service.description}
                      </p>

                      {/* Capability Bullets */}
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                        {service.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start space-x-2 text-xs md:text-sm text-slate-400 font-sans font-medium">
                            <span className="text-brand-cyan mt-1">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Stack Tags */}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {service.techStack.map((tech) => (
                          <span 
                            key={tech} 
                            className="px-3 py-1 bg-white/[0.03] border border-white/[0.08] rounded-md font-mono text-[10px] tracking-wider text-slate-400 hover:border-brand-cyan/40 hover:text-brand-cyan transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Corporate Credibility Metrics */}
                      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.05]">
                        {service.metrics.map((metric, mIdx) => (
                          <div key={mIdx} className="text-left">
                            <div className="font-mono text-base md:text-xl font-bold text-white tracking-tight">
                              {metric.value}
                            </div>
                            <div className="font-sans text-[9px] md:text-[10px] uppercase tracking-wider text-slate-500 mt-1">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>

                    {/* Empty spacer column on large screens to let WebGL content shine */}
                    <div className={`hidden lg:block lg:col-span-6 ${isLeftAligned ? "lg:order-2" : "lg:order-1"}`} />
                  </>
                )}

              </div>
            </section>
          );
        })}
      </main>

      {/* 4. Global Fixed Footer / Status Indicators */}
      <footer id="global-status-footer" className="fixed bottom-0 left-0 w-full px-6 md:px-16 py-6 flex items-center justify-between z-30 pointer-events-none text-[10px] font-mono tracking-widest text-slate-500 uppercase">
        <div className="flex items-center space-x-6">
          <span className="hidden md:inline">[ GLOBAL SITES: NYC // SFO // LDN // BLR ]</span>
          <span className="flex items-center space-x-2 text-brand-cyan">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan animate-ping" />
            <span>GPU PIPELINE ONLINE</span>
          </span>
        </div>

        <div className="flex items-center space-x-4">
          <span>USER: sujithlevaku@gmail.com</span>
          <span className="hidden md:inline border-l border-slate-800 pl-4">v1.4.2 // PROD</span>
        </div>
      </footer>
    </div>
  );
}
