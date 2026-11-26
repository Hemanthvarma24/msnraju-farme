"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, MessageCircle, Clock, Sparkles } from "lucide-react";
import Logo from "@/components/Logo";

const links = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Fresh Products", href: "/products" },
  { label: "Services & B2B", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      {/* Top Notification Bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-badge">
            <Sparkles size={12} />
            <span>Daily Harvest · 100% Antibiotic-Free · Free Delivery ₹500+</span>
          </div>

          <div className="topbar-links">
            <a
              href="https://wa.me/919876543210?text=Hi%20MSN%20Farms%2C%20I%20would%20like%20to%20inquire%20about%20fresh%20poultry%20and%20eggs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order via WhatsApp"
            >
              <MessageCircle size={13} />
              <span>WhatsApp: +91 98765 43210</span>
            </a>
            <span className="top-sep">|</span>
            <span className="topbar-hours" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
              <Clock size={12} /> Mon–Sat: 7:00 AM – 7:00 PM
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation Wrap */}
      <div className="container nav-wrap">
        <Logo theme="header" onClick={() => setOpen(false)} />

        {/* Mobile Hamburger Toggle */}
        <button
          className="mobile-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Navigation Links */}
        <nav className={`nav-links ${open ? "open" : ""}`}>
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${isActive ? "active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}

          {/* Mobile CTA inside dropdown */}
          <div style={{ display: open ? "flex" : "none", flexDirection: "column", gap: "10px", marginTop: "16px" }}>
            <a
              href="https://wa.me/919876543210?text=Hi%20MSN%20Farms%2C%20I%20want%20to%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta-whatsapp"
              style={{ justifyContent: "center" }}
            >
              <MessageCircle size={16} /> Order on WhatsApp
            </a>
            <Link
              href="/contact"
              className="nav-cta"
              style={{ justifyContent: "center" }}
              onClick={() => setOpen(false)}
            >
              Contact Farm <span>→</span>
            </Link>
          </div>
        </nav>

        {/* Desktop Quick Action Buttons */}
        <div className="nav-actions">
          <a
            href="https://wa.me/919876543210?text=Hi%20MSN%20Farms%2C%20I%20would%20like%20to%20order%20fresh%20eggs%20and%20poultry"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta-whatsapp"
          >
            <MessageCircle size={15} /> Order on WhatsApp
          </a>
          <Link href="/contact" className="nav-cta">
            Get in touch
          </Link>
        </div>
      </div>
    </header>
  );
}
