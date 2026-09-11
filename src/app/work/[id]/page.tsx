import React from "react";
import Navbar from "@/components/Navbar";
import { ArrowLeft, Clock, Target, Lightbulb, Trophy } from "lucide-react";
import Link from "next/link";
import { workData } from "@/data/work";

export default async function WorkDetail(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const { id } = params;
  
  const study = workData.find(s => s.id === id);

  if (!study) {
    return (
      <main className="relative flex flex-col w-full pt-40 pb-24 bg-[var(--background)] min-h-screen items-center justify-center">
        <Navbar />
        <h1 className="text-4xl text-[var(--foreground)]">Case Study Not Found</h1>
        <Link href="/work" className="mt-8 text-brand-green hover:underline">Return to Cases</Link>
      </main>
    );
  }

  return (
    <main className="relative flex flex-col w-full pt-32 pb-24 bg-[var(--background)] min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <div className="container mx-auto px-3 sm:px-4 md:px-6 relative z-10">
        <Link href="/work" className="inline-flex items-center gap-2 text-[var(--foreground)] opacity-50 hover:opacity-100 hover:text-brand-green mb-12 font-mono uppercase text-xs tracking-widest transition-colors">
          <ArrowLeft size={16} /> Back to Cases & Stories
        </Link>
        
        <div className="max-w-4xl">
          <div className="text-brand-green text-[11px] font-mono tracking-[0.3em] uppercase mb-4 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            CASE STUDY: {study.category}
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold mb-8 text-[var(--foreground)] tracking-tight leading-tight">
            {study.title}
          </h1>
          <div className="w-20 h-1 bg-brand-green mb-10" />
        </div>
      </div>

      {/* Meta Bar */}
      <div className="w-full border-y border-white/10 bg-[var(--brand-navy-light)]/50 backdrop-blur-md py-6 mt-8">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 flex flex-wrap gap-12 text-[var(--foreground)] opacity-80">
          <div>
            <div className="text-[10px] font-mono text-brand-green tracking-widest uppercase mb-1">Client Sector</div>
            <div className="font-semibold">{study.clientSector}</div>
          </div>
          <div>
            <div className="text-[10px] font-mono text-brand-green tracking-widest uppercase mb-1">Duration</div>
            <div className="font-semibold flex items-center gap-2">
              <Clock size={14} />
              {study.duration}
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-3 sm:px-4 md:px-6 relative z-10 mt-16">
        <div className="max-w-3xl mx-auto space-y-16">
          
          {/* Executive Summary */}
          <div className="text-xl md:text-2xl text-[var(--foreground)] leading-relaxed font-light">
            <span className="text-brand-green font-bold mr-2">Overview:</span>
            {study.detailedBrief}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/10">
            {/* Challenge */}
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-red-400">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)]">The Challenge</h3>
              <p className="text-[var(--foreground)] opacity-70 leading-relaxed">
                {study.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-blue-400">
                <Lightbulb size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)]">Our Solution</h3>
              <p className="text-[var(--foreground)] opacity-70 leading-relaxed">
                {study.solution}
              </p>
            </div>

            {/* Impact */}
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-full bg-[var(--brand-green)]/10 flex items-center justify-center text-brand-green">
                <Trophy size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--foreground)]">The Impact</h3>
              <p className="text-[var(--foreground)] opacity-70 leading-relaxed">
                {study.impact}
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </main>
  );
}
