"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = ({ scrollContainerId }: { scrollContainerId?: string }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerId) {
        const container = document.getElementById(scrollContainerId);
        if (container) {
          setIsScrolled(container.scrollTop > 40);
          return;
        }
      }
      setIsScrolled(window.scrollY > 40);
    };

    const target = scrollContainerId ? document.getElementById(scrollContainerId) : null;
    const scrollTarget = target || window;

    scrollTarget.addEventListener("scroll", handleScroll, { passive: true });
    
    // Initial check
    handleScroll();

    return () => {
      scrollTarget.removeEventListener("scroll", handleScroll);
    };
  }, [scrollContainerId]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Cases", href: "/work" },
    { name: "Why Saimag", href: "/why-saimag" },
    { name: "Products", href: "/products" },
  ];

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 pointer-events-auto border-b ${
        isScrolled || pathname !== "/"
          ? "bg-[#051408]/90 backdrop-blur-md shadow-lg border-brand-green/20"
          : "bg-transparent border-transparent"
      }`}>
        {/* Desktop Layout: 3-column grid — links left | logo center | controls right */}
        <div className="hidden md:grid grid-cols-3 items-center px-6 py-1.5" style={{ minHeight: '48px' }}>

          {/* Left: Nav Links */}
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`group relative text-[10px] font-bold uppercase tracking-widest transition-colors ${
                  pathname === link.href ? "text-brand-green opacity-100" : "text-[var(--foreground)] opacity-70 hover:opacity-100 hover:text-brand-green"
                }`}
              >
                {link.name}
                <span 
                  className={`absolute -bottom-1 left-0 h-[2px] bg-brand-green transition-all duration-300 ${
                    pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                  }`} 
                />
              </Link>
            ))}
          </div>

          {/* Center: Logo */}
          <div className="flex justify-center">
            <Link href="/" className="flex items-center group">
              <img 
                src="/logo-saimagsystems-nobg.png" 
                alt="Saimag Systems" 
                className="h-5 md:h-6 lg:h-7 w-auto object-contain transition-transform group-hover:scale-105 duration-300 logo-img"
              />
            </Link>
          </div>

          {/* Right: CTA */}
          <div className="flex items-center justify-end gap-4">
            <Link href="/contact">
              <button className="group flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-brand-green/40 bg-brand-green text-[#051408] text-[10px] font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(125,193,67,0.3)] cursor-pointer">
                Get a Quote
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="flex md:hidden items-center justify-between px-4 py-1.5">
          <Link href="/" className="flex items-center">
            <img 
              src="/logo-saimagsystems-nobg.png" 
              alt="Saimag Systems" 
              className="h-5.5 sm:h-6 w-auto object-contain logo-img"
            />
          </Link>

          <div className="flex items-center gap-2">
            <button
              className="text-[var(--foreground)] p-1 min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[99] bg-[var(--brand-navy)] flex flex-col p-8 pt-24 pb-28 justify-between"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-2xl font-display font-bold transition-colors ${
                    pathname === link.href ? "text-brand-green" : "text-[var(--foreground)] hover:text-brand-green opacity-80"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-auto">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-brand-green text-[#051408] font-bold text-base cursor-pointer">
                  Get a Quote
                  <ArrowRight className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
