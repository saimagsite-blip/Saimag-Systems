import React from "react";
import Navbar from "@/components/Navbar";
import { ArrowLeft, CheckCircle2, ChevronRight, Activity } from "lucide-react";
import Link from "next/link";
import { servicesData } from "@/data/services";

export default async function ServiceDetail(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const { id } = params;
  
  const service = servicesData.find(s => s.id === id);

  if (!service) {
    return (
      <main className="relative flex flex-col w-full pt-40 pb-24 bg-[var(--background)] min-h-screen items-center justify-center">
        <Navbar />
        <h1 className="text-4xl text-[var(--foreground)]">Service Not Found</h1>
        <Link href="/services" className="mt-8 text-brand-green hover:underline">Return to Services</Link>
      </main>
    );
  }

  return (
    <main className="relative flex flex-col w-full pt-32 pb-24 bg-[var(--background)] min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <div className="container mx-auto px-3 sm:px-4 md:px-6 relative z-10">
        <Link href="/services" className="inline-flex items-center gap-2 text-[var(--foreground)] opacity-50 hover:opacity-100 hover:text-brand-green mb-12 font-mono uppercase text-xs tracking-widest transition-colors">
          <ArrowLeft size={16} /> Back to Services
        </Link>
        
        <div className="max-w-4xl">
          <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            {service.category} SERVICE
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-extrabold mb-8 text-[var(--foreground)] tracking-tight">
            {service.title}
          </h1>
          <div className="w-20 h-1 bg-brand-green mb-10" />
          <p className="text-xl md:text-2xl text-[var(--foreground)] opacity-70 leading-relaxed font-light">
            {service.desc}
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-3 sm:px-4 md:px-6 relative z-10 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Main Brief */}
          <div className="lg:col-span-8">
            <h2 className="text-2xl font-bold text-[var(--foreground)] mb-6 flex items-center gap-3">
              <Activity className="text-brand-green" size={24} />
              Service Overview
            </h2>
            <div className="prose prose-lg prose-invert max-w-none">
              <p className="text-[var(--foreground)] opacity-80 leading-loose text-lg">
                {service.detailedBrief}
              </p>
            </div>

            {service.features.length > 0 && (
              <div className="mt-16 p-8 rounded-2xl bg-[var(--brand-navy-light)]/50 border border-white/5 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-[var(--foreground)] mb-6">Core Capabilities</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-[var(--foreground)] opacity-90">
                      <CheckCircle2 className="text-brand-green shrink-0 mt-1" size={18} />
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar / Stats */}
          <div className="lg:col-span-4 space-y-8">
            <div className="p-8 rounded-2xl bg-[var(--brand-navy-light)] border border-[var(--brand-green)]/20 shadow-2xl shadow-[var(--brand-green)]/5">
              <h3 className="text-sm font-mono text-[var(--foreground)] opacity-50 uppercase tracking-widest mb-8">Performance Metrics</h3>
              
              <div className="space-y-8">
                <div>
                  <div className="text-4xl font-display font-bold text-[var(--foreground)] mb-2">{service.stats.metric1}</div>
                  <div className="text-sm text-brand-green font-mono uppercase tracking-wider">{service.stats.metric1Label}</div>
                </div>
                <div className="w-full h-[1px] bg-white/10" />
                <div>
                  <div className="text-4xl font-display font-bold text-[var(--foreground)] mb-2">{service.stats.metric2}</div>
                  <div className="text-sm text-brand-green font-mono uppercase tracking-wider">{service.stats.metric2Label}</div>
                </div>
              </div>
            </div>

            <Link href="/contact" className="w-full">
              <button className="w-full py-5 rounded-xl bg-[var(--foreground)] text-[var(--background)] font-bold flex items-center justify-center gap-2 hover:bg-brand-green hover:text-[var(--background)] transition-colors">
                Contact Now
                <ChevronRight size={18} />
              </button>
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
}
