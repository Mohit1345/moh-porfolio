import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, CheckCircle2, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [form, setForm] = useState({ name: '', email: '', budget: 'Below $5k', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xbdepkwv", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (response.ok) {
        setSubmitted(true);
        setForm({ name: '', email: '', budget: 'Below $5k', message: '' });
      } else {
        alert("Failed to send message. Please try again or email directly.");
      }
    } catch (error) {
      alert("Network error. Please check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const budgets = ['Below $5k', '$5k - $10k', '$10k - $25k', '$25k+'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">

          {/* Backdrop Glassmorphism overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0C0C0C]/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative bg-[#141414] border border-[#D7E2EA]/20 rounded-2xl sm:rounded-[32px] w-full max-w-4xl max-h-[95vh] overflow-y-auto shadow-[0_20px_50px_rgba(182,0,168,0.15)] grid grid-cols-1 md:grid-cols-12 z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-[#D7E2EA]/60 hover:text-white transition-colors duration-200 z-20 cursor-pointer p-2 rounded-full bg-[#1c1c1c]"
            >
              <X size={18} />
            </button>

            {/* Left Column: Direct info panel (5 Cols) */}
            <div className="md:col-span-5 bg-gradient-to-br from-[#1c1424] to-[#0d0912] p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-8 border-b md:border-b-0 md:border-r border-[#D7E2EA]/10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#B600A8]/10 text-[#B600A8] rounded-full border border-[#B600A8]/20 text-[10px] sm:text-xs font-semibold tracking-wider uppercase mb-6">
                  <Sparkles size={12} /> Live Status: ON
                </div>
                <h3 className="text-2xl sm:text-3xl font-black uppercase text-[#D7E2EA] tracking-tight leading-none mb-4">
                  Let&apos;s build together
                </h3>
                <p className="text-[#D7E2EA]/60 text-sm font-light leading-relaxed">
                  Have an outstanding automation requirement, AI pipeline, or robust software concept? Tell me the details and let&apos;s map out a breathtaking execution.
                </p>
              </div>

              {/* Direct Channels */}
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1c1c1c] border border-[#D7E2EA]/10 flex items-center justify-center text-[#B600A8] shrink-0">
                    <Mail size={16} />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest leading-none mb-0.5">Email address</span>
                    <a href="mailto:chawlamohit45@gmail.com" className="text-xs sm:text-sm font-medium text-[#D7E2EA] hover:text-[#B600A8] transition-colors truncate block">chawlamohit45@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1c1c1c] border border-[#D7E2EA]/10 flex items-center justify-center text-[#7621B0] shrink-0">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest leading-none mb-0.5">Phone / WhatsApp</span>
                    <a href="tel:+918788048237" className="text-xs sm:text-sm font-medium text-[#D7E2EA] hover:text-[#7621B0] transition-colors">+91 878-804-8237</a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#1c1c1c] border border-[#D7E2EA]/10 flex items-center justify-center text-[#BE4C00] shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="block text-[10px] text-[#D7E2EA]/40 uppercase tracking-widest leading-none mb-0.5">Location</span>
                    <span className="text-xs sm:text-sm font-medium text-[#D7E2EA]">Pune, Maharashtra, India</span>
                  </div>
                </div>
              </div>

              {/* Footer text */}
              <p className="text-[10px] text-[#D7E2EA]/30 tracking-wider uppercase font-light">
                MOHIT AI SOLUTIONS CREATED IN 2026
              </p>
            </div>

            {/* Right Column: Dynamic Form panel (7 Cols) */}
            <div className="md:col-span-7 p-6 sm:p-8 md:p-10 flex flex-col justify-center">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 flex flex-col items-center"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#B600A8]/20 text-[#B600A8] border border-[#B600A8]/30 flex items-center justify-center mb-6">
                    <CheckCircle2 size={36} className="animate-pulse" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold uppercase text-[#D7E2EA] tracking-tight mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-sm text-[#D7E2EA]/70 max-w-sm font-light mb-8">
                    Thank you for your response! I will examine your project scope and contact you back shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full border border-[#D7E2EA]/20 hover:border-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer text-[#D7E2EA] hover:text-white"
                  >
                    Send another query
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Row 1: Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-1.5">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Alexis"
                        className="w-full bg-[#1c1c1c] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-[#D7E2EA] text-sm focus:outline-none focus:border-[#B600A8] transition-colors placeholder:text-[#D7E2EA]/30"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-1.5">Email address *</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        placeholder="alexis@domain.com"
                        className="w-full bg-[#1c1c1c] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-[#D7E2EA] text-sm focus:outline-none focus:border-[#B600A8] transition-colors placeholder:text-[#D7E2EA]/30"
                      />
                    </div>
                  </div>

                  {/* Row 2: Budget Select items */}
                  <div>
                    <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-2">Estimated Budget Range</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {budgets.map(b => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setForm({ ...form, budget: b })}
                          className={`py-2.5 px-3 rounded-xl border text-[11px] sm:text-xs font-semibold transition-all duration-200 cursor-pointer text-center ${
                            form.budget === b
                              ? 'bg-[#B600A8] border-[#B600A8] text-white shadow-md'
                              : 'bg-[#1c1c1c] border-[#D7E2EA]/15 text-[#D7E2EA]/85 hover:border-[#D7E2EA]/30'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Row 3: Message Block */}
                  <div>
                    <label className="block text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-medium mb-1.5">Project Scope / Details *</label>
                    <textarea
                      required
                      rows={4}
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      placeholder="Please elaborate on your requirements, timeline constraints..."
                      className="w-full bg-[#1c1c1c] border border-[#D7E2EA]/15 rounded-xl px-4 py-3 text-[#D7E2EA] text-sm focus:outline-none focus:border-[#B600A8] transition-colors resize-none placeholder:text-[#D7E2EA]/30"
                    />
                  </div>

                  {/* Submission button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-[#B600A8] to-[#7621B0] hover:scale-[1.01] transition-transform duration-200 active:scale-95 text-white font-semibold uppercase tracking-widest text-xs sm:text-sm py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Encrypting & Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} /> Send Message to Mohit
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
