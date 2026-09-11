"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Briefcase, Laptop, Phone } from "lucide-react";

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const navItems = [
    { name: "Home", href: "/", icon: <Home /> },
    { name: "Services", href: "/services", icon: <Briefcase /> },
    { name: "Products", href: "/products", icon: <Laptop /> },
    { name: "Contact", href: "/contact", icon: <Phone /> },
  ];

  return (
    <nav className="bottom-nav md:hidden">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.name}
            href={item.href}
            className={`nav-item ${isActive ? "active" : ""}`}
          >
            {React.cloneElement(item.icon, {
              className: `w-5 h-5 ${isActive ? "text-brand-green" : "text-white/40"}`
            })}
            <span className={isActive ? "text-brand-green" : "text-white/40"}>
              {item.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
