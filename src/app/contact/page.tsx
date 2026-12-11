"use client";

import React, { useState, useEffect, Suspense } from "react";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { Phone, Mail, MapPin, MessageSquare, ArrowRight, ArrowUpRight, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { resolveZcGadValue, trackWhatsAppClick } from "@/lib/tracking";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const productTitle = searchParams?.get("productTitle");
  const urlGclid =
    searchParams?.get("gclid") ||
    searchParams?.get("gbraid") ||
    searchParams?.get("wbraid");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (productTitle) {
      setMessage(`I am interested in renting the ${productTitle}. Please provide more information and a quote.`);
    }
  }, [productTitle]);

  useEffect(() => {
    const resolved = resolveZcGadValue(urlGclid);
    const elem = document.getElementById("zc_gad") as HTMLInputElement | null;
    if (resolved && elem && !elem.value) {
      elem.value = resolved;
    }
  }, [urlGclid]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    const formattedText = `Hello Saimag Systems, I am interested in renting IT equipment. Here are my details:

  *Name:* ${name}
  *Email:* ${email}
  *Phone:* ${phone}
  *Message:* ${message}`;

    const encodedText = encodeURIComponent(formattedText);
    const whatsappUrl = `https://wa.me/917208499092?text=${encodedText}`;

    // Pre-open window synchronously to prevent browser popup blockers after async await
    const whatsappWindow = window.open("", "_blank");

    const zcGadValue = resolveZcGadValue(urlGclid);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 3500);

      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          zc_gad: zcGadValue,
          productTitle,
        }),
        signal: controller.signal,
      }).catch((err) => {
        console.error("Lead submission error (continuing to WhatsApp):", err);
      });

      clearTimeout(timeoutId);
    } catch (err) {
      console.error("Error submitting lead:", err);
    } finally {
      if (whatsappWindow) {
        whatsappWindow.location.href = whatsappUrl;
      } else {
        window.open(whatsappUrl, "_blank");
      }
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative flex flex-col w-full pt-24 md:pt-28 pb-20 bg-brand-navy min-h-screen">
      <Navbar />

      <section className="relative">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center mb-10 md:mb-16"
          >
            <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-4 md:mb-6">● Let's Talk</div>
            <h1 className="text-4xl md:text-8xl font-display font-extrabold leading-tight mb-4 md:mb-8">
              Reliability <br />
              <span className="text-gradient">Starts Here</span>
            </h1>
            <p className="text-white/50 text-sm md:text-xl max-w-2xl leading-relaxed">
              We operate across all major Indian metros with on site technician support available for technical assistance.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
            <div className="flex flex-col justify-center">
              <h2 className="text-2xl md:text-4xl font-display font-bold mb-6 md:mb-12">Connect with our <br /> sales specialists.</h2>

              <div className="flex flex-col gap-6 md:gap-10">
                {[
                  { icon: <Phone />, label: "Emergency Hotline", val: "+91 7208499092", sub: "Available for technical support" },
                  { icon: <Mail />, label: "Sales Email", val: "sales@saimag.net", sub: "Get a quote within 2 hours" },
                  { icon: <MapPin />, label: "Headquarters", val: "Khar West, Mumbai", sub: "603 Simran Plaza, 4th Road" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 md:gap-8 group cursor-pointer"
                  >
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/5 flex items-center justify-center text-brand-green group-hover:bg-brand-green group-hover:text-brand-navy transition-all duration-500 shrink-0">
                      {item.icon && React.isValidElement(item.icon) ? React.cloneElement(item.icon as React.ReactElement<{ size: number }>, { size: 18 }) : null}
                    </div>
                    <div>
                      <div className="text-[9px] md:text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] mb-0.5">{item.label}</div>
                      <div className="text-base md:text-xl font-bold group-hover:text-brand-green transition-colors">{item.val}</div>
                      <div className="text-[10px] md:text-xs text-white/20 mt-0.5">{item.sub}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 md:mt-16 bg-[#25D366]/10 p-6 md:p-10 rounded-2xl md:rounded-3xl border border-[#25D366]/20 group cursor-pointer hover:bg-[#25D366]/20 transition-all"
                onClick={() => {
                  trackWhatsAppClick("Contact Express Quote Card");
                  window.open("https://wa.me/917208499092?text=Hello%20Saimag%20Systems,%20I%20have%20an%20inquiry.", "_blank");
                }}
              >
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <div className="p-2 md:p-3 bg-[#25D366] rounded-xl text-white">
                    <MessageSquare size={20} />
                  </div>
                  <ArrowUpRight size={20} className="text-[#25D366] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-1.5 text-[#25D366]">Express Quote</h3>
                <p className="text-white/40 text-xs md:text-sm">Scan or click to chat with us immediately on WhatsApp for bulk inquiries.</p>
              </motion.div>
            </div>

            <GlassCard className="p-5 md:p-16 border-white/10 bg-white/[0.01]">
              <form className="space-y-5 md:space-y-8" onSubmit={handleSubmit}>
                <input type="hidden" id="zc_gad" name="zc_gad" value="" />
                <div className="flex flex-col gap-2 md:gap-3">
                  <label className="text-[9px] md:text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:px-6 md:py-4 focus:outline-none focus:border-brand-green backdrop-blur-md transition-colors text-white"
                  />
                </div>

                <div className="flex flex-col gap-2 md:gap-3">
                  <label className="text-[9px] md:text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Email Address *</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@company.com"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:px-6 md:py-4 focus:outline-none focus:border-brand-green backdrop-blur-md transition-colors text-white"
                  />
                </div>

                <div className="flex flex-col gap-2 md:gap-3">
                  <label className="text-[9px] md:text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Phone Number *</label>
                  <input
                    required
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 99999 99999"
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:px-6 md:py-4 focus:outline-none focus:border-brand-green backdrop-blur-md transition-colors text-white"
                  />
                </div>

                <div className="flex flex-col gap-2 md:gap-3">
                  <label className="text-[9px] md:text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">Message *</label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your technical requirements..."
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 md:px-6 md:py-4 focus:outline-none focus:border-brand-green backdrop-blur-md transition-colors resize-none text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 md:py-6 rounded-xl md:rounded-2xl btn-primary-gradient text-brand-navy font-bold text-sm md:text-xl flex items-center justify-center gap-2 md:gap-3 shadow-2xl cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed transition-all"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Submitting & Opening WhatsApp...
                    </>
                  ) : (
                    <>
                      Send Message on WhatsApp
                      <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            </GlassCard>
          </div>
        </div>
      </section>
      <footer className="lg:hidden py-16 px-6 border-t border-white/5 mt-20 text-center opacity-30 text-[10px] font-mono tracking-[0.4em] uppercase">
        Connecting Pan India Infrastructure
      </footer>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-brand-navy" />}>
      <ContactFormContent />
    </Suspense>
  );
}
