import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MapPin, Send, HelpCircle, CheckCircle, Smartphone, ExternalLink, Calendar, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { ContactFormData } from "../types";

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    phoneNumber: "",
    serviceInterest: "Modular Kitchen",
    budgetRange: "₹3 Lakhs - ₹5 Lakhs",
    additionalMessage: ""
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const budgetOptions = [
    "₹2 Lakhs - ₹4 Lakhs",
    "₹4 Lakhs - ₹7 Lakhs",
    "₹7 Lakhs - ₹12 Lakhs",
    "₹12 Lakhs - ₹20 Lakhs",
    "₹20 Lakhs+"
  ];

  const serviceOptions = [
    "Modular Kitchen",
    "Bedroom Interior",
    "Luxury Living Room",
    "False Ceiling & LED",
    "Office Architecture",
    "Full House Renovation",
    "Pooja Room Mandir",
    "Commercial Showroom"
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phoneNumber) return;
    
    setSubmitting(true);
    
    // Simulate luxury API registration latency
    setTimeout(() => {
      setSubmitting(false);
      setFormSubmitted(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      phoneNumber: "",
      serviceInterest: "Modular Kitchen",
      budgetRange: "₹3 Lakhs - ₹5 Lakhs",
      additionalMessage: ""
    });
    setFormSubmitted(false);
  };

  return (
    <section id="contact" className="relative py-20 bg-[#0a0a0a] overflow-hidden">
      {/* Background radial soft light gradient */}
      <div className="absolute w-[50vw] h-[50vw] rounded-full bg-cyan-400/[0.03] blur-[140px] top-1/3 left-0 pointer-events-none" />
      <div className="absolute w-[50vw] h-[50vw] rounded-full bg-pink-500/[0.03] blur-[145px] bottom-0 right-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" id="contact-outer-block">
        
        {/* Title Block */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00f0ff]/10 border border-[#00f0ff]/35 mb-3"
          >
            <Calendar className="w-3.5 h-3.5 text-[#00f0ff]" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#00f0ff] uppercase font-bold">
              EST STATE REGISTER
            </span>
          </motion.div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display uppercase tracking-tight text-white">
            Secure Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-[#d4af37] to-cyan-400">Free Consultation</span>
          </h2>
          <div className="w-20 h-1 bg-cyan-400 mx-auto mt-4 rounded-full shadow-[0_0_8px_rgba(0,240,255,0.8)]" />
          <p className="text-xs sm:text-sm text-gray-400 font-sans max-w-xl mx-auto mt-4 leading-relaxed font-light">
            Receive detailed, transparent pricing models and 3D mock structures without charge. Complete our design brief below.
          </p>
        </div>

        {/* Contact Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Details & Custom styled Map (Left Column) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between" id="contact-info-panel">
            
            <div className="space-y-6">
              <h3 className="text-xl font-bold font-display text-white uppercase tracking-wider text-left">
                Direct Conversion Channels
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Click to Call Converter */}
                <a
                  href="tel:+919263860117"
                  className="p-5 rounded-2xl bg-black/60 border border-white/[0.05] hover:border-cyan-400/30 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_0_15px_rgba(0,240,255,0.08)] group text-left"
                >
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit mb-4">
                    <Smartphone className="w-5 h-5 animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-[#d4af37] uppercase font-bold">Connect Instant</span>
                    <h4 className="text-sm font-semibold text-white font-mono mt-1">+91 92638 60117</h4>
                  </div>
                </a>

                {/* Click to WhatsApp Converter */}
                <a
                  href="https://wa.me/919263860117?text=Hi%20Niwas%20Interior,%20I'm%20interested%20in%20a%20luxury%20site%20consultation."
                  target="_blank"
                  rel="noreferrer"
                  className="p-5 rounded-2xl bg-black/60 border border-white/[0.05] hover:border-emerald-500/30 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_0_15px_rgba(16,185,129,0.08)] group text-left"
                >
                  <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit mb-4">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-bold">WhatsApp Direct</span>
                    <h4 className="text-sm font-semibold text-white font-mono mt-1">Chat on WhatsApp</h4>
                  </div>
                </a>
              </div>

              {/* Showroom office base detail */}
              <div className="p-6 rounded-2xl bg-black/60 border border-white/[0.05] flex gap-4 items-start text-left">
                <div className="p-3 rounded-xl bg-pink-500/10 text-pink-500 flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono tracking-widest text-[#d4af37] uppercase font-extrabold mb-1">HQ Patna Showroom</h4>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans font-light">
                    Gopi Tower, Near Pall Shatabdi Mall, Saguna More, Danapur, Patna, Bihar – 801503
                  </p>
                  <span className="text-[10px] font-mono tracking-wide text-gray-500 block mt-2">
                    Open Hours: Mon to Sun (10:00 AM - 8:30 PM)
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Styled Luxury Vector Map with high-aesthetic look */}
            <div className="rounded-3xl overflow-hidden border border-white/5 bg-black/80 p-1 bg-gradient-to-br from-white/5 via-transparent to-cyan-500/10 relative shadow-2xl flex flex-col justify-between">
              <div className="relative aspect-[16/10] bg-[#0c0c0c] rounded-2xl overflow-hidden flex flex-col items-center justify-center text-center p-4">
                
                {/* Background Vector Map Grid representation */}
                <div className="absolute inset-0 opacity-[0.06] select-none pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at center, #00f0ff 1.5px, transparent 1.5px)", backgroundSize: "18px 18px" }} />
                
                {/* Glowing Target marker representing Saguna More Showroom */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center animate-pulse mb-3 border border-rose-500/25">
                    <MapPin className="w-8 h-8 text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.6)]" />
                  </div>
                  <h4 className="text-xs font-bold font-display uppercase tracking-widest text-white mb-1">Gopi Tower, Danapur</h4>
                  <p className="text-[10.5px] font-mono text-gray-400 uppercase tracking-widest">Saguna More landmark zone • patna</p>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center bg-black/90 p-3 rounded-xl border border-white/10 backdrop-blur-md">
                  <span className="text-[10px] font-mono text-gray-300">Live navigation enabled</span>
                  <a
                    href="https://maps.google.com/?q=Niwas+Interior+Gopi+Tower+Saguna+More+Danapur+Patna"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#d4af37] text-black text-[9.5px] font-extrabold font-sans uppercase tracking-widest hover:bg-white transition-colors cursor-pointer"
                  >
                    Directions
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

              </div>
            </div>

          </div>

          {/* Luxury Interactive Form Sheet (Right Column) */}
          <div className="lg:col-span-7" id="contact-booking-form">
            <div className="rounded-3xl bg-black/45 border border-white/[0.06] backdrop-blur-md p-6 sm:p-10 relative">
              <div className="absolute top-0 right-10 h-[1.5px] w-32 bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent" />
              
              <AnimatePresence mode="wait">
                {!formSubmitted ? (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="text-xl font-bold font-display text-white uppercase tracking-wider text-left mb-2">
                        Get A Turnkey Quotation
                      </h3>
                      <p className="text-xs text-gray-400 font-sans text-left leading-relaxed">
                        Enter your contact details. A certified interior project coordinator will register your inquiry and get in touch within 2 hours.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name input */}
                      <div className="text-left space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold block">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Marshal Dev"
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#ff007f] focus:ring-1 focus:ring-[#ff007f]/40 transition-all font-sans"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="text-left space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold block">
                          Phone Contact *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phoneNumber}
                          onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 transition-all font-mono"
                        />
                      </div>

                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Category Selection dropdown */}
                      <div className="text-left space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold block">
                          Segment of Interest
                        </label>
                        <div className="relative">
                          <select
                            value={formData.serviceInterest}
                            onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                            className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400 appearance-none font-sans"
                          >
                            {serviceOptions.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#0d0d0d] text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">
                            ▼
                          </div>
                        </div>
                      </div>

                      {/* Budget scale */}
                      <div className="text-left space-y-2">
                        <label className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold block">
                          Project Budget Bracket
                        </label>
                        <div className="relative">
                          <select
                            value={formData.budgetRange}
                            onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                            className="w-full bg-[#0d0d0d] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400 appearance-none font-sans"
                          >
                            {budgetOptions.map((opt) => (
                              <option key={opt} value={opt} className="bg-[#0d0d0d] text-white">
                                {opt}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">
                            ▼
                          </div>
                        </div>
                      </div>

                    </div>

                    {/* Additional specifications */}
                    <div className="text-left space-y-2">
                      <label className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold block">
                        Requirements or Site Location
                      </label>
                      <textarea
                        rows={3}
                        value={formData.additionalMessage}
                        onChange={(e) => setFormData({ ...formData, additionalMessage: e.target.value })}
                        placeholder="Mention any specific details (e.g. 3BHK flat at Bailey road, vastu preference, open kitchen design)"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400/40 transition-all font-sans"
                      />
                    </div>

                    {/* Submit action block */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4.5 rounded-xl text-xs sm:text-sm font-extrabold font-sans uppercase tracking-widest text-white bg-gradient-to-r from-[#ff007f] via-rose-500 to-[#d4af37] shadow-[0_0_20px_rgba(255,0,127,0.25)] hover:shadow-[0_0_35px_rgba(255,0,127,0.45)] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
                    >
                      {submitting ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                          Registering site brief...
                        </>
                      ) : (
                        <>
                          Book Free Site Consultation
                          <Send className="w-4 h-4 text-white" />
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success-container"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center flex flex-col items-center justify-center space-y-6"
                    id="booking-success-indicator"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 animate-bounce">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    
                    <div className="text-center space-y-2">
                      <h3 className="text-2xl font-black font-display text-white uppercase tracking-wider">
                        Consultation Scheduled!
                      </h3>
                      <p className="text-sm text-[#d4af37] font-mono tracking-widest uppercase">
                        Registration Slot: verified
                      </p>
                      <p className="text-xs text-gray-400 max-w-sm mx-auto font-sans leading-relaxed">
                        Thank you <span className="text-white font-bold">{formData.fullName}</span>. A premier design architect from Gopi Tower headquarters will contact you on <span className="text-white font-mono font-bold">{formData.phoneNumber}</span> to formulate your customized 3D spatial layout.
                      </p>
                    </div>

                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] text-xs font-bold font-sans uppercase tracking-widest text-gray-300 hover:text-white transition-all cursor-pointer"
                    >
                      Submit Another Site Brief
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
