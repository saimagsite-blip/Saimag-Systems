"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Work", href: "/work" },
    { name: "About", href: "/about" },
    { name: "Why Saimag", href: "/why-saimag" },
    { name: "Products", href: "/products" },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-[100] flex justify-center px-6 pt-6 pointer-events-none">
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className={`w-full max-w-6xl flex items-center justify-between px-8 py-3 rounded-full border border-white/20 transition-all duration-700 pointer-events-auto ${
            isScrolled || pathname !== "/"
              ? "bg-white/10 backdrop-blur-3xl py-2 border-white/40 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
              : "bg-white/[0.03] backdrop-blur-2xl"
          }`}
          style={{
            boxShadow: "inset 0 0 20px rgba(255,255,255,0.05), 0 20px 40px rgba(0,0,0,0.4)"
          }}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <img 
              src="/saimag-logo.png" 
              alt="Saimag Systems" 
              className="h-8 md:h-10 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`group relative text-[12px] font-bold uppercase tracking-widest transition-colors ${
                  pathname === link.href ? "text-brand-green" : "text-white/50 hover:text-white"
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

          {/* CTA */}
          <div className="hidden md:block">
            <Link href="/contact">
              <button className="group flex items-center gap-2 px-6 py-2 rounded-full border border-brand-green/40 bg-brand-green text-brand-navy text-[12px] font-bold uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(125,193,67,0.3)]">
                Get a Quote
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </motion.div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[99] bg-brand-navy flex flex-col p-10 pt-32"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-3xl font-display font-bold transition-colors ${
                    pathname === link.href ? "text-brand-green" : "text-white hover:text-brand-green"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-auto">
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full flex items-center justify-center gap-2 py-5 rounded-2xl bg-brand-green text-brand-navy font-bold text-lg">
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
