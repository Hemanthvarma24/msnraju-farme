"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ShieldCheck,
  Heart,
  Send,
  CheckCircle2,
} from "lucide-react";
import Logo from "@/components/Logo";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="site-footer">
      {/* MAIN FOOTER GRID */}
      <div className="container">
        <div className="footer-top">
          {/* Brand Column */}
          <div className="footer-col footer-brand-col">
            <Logo theme="light" />
            <p className="footer-desc">
              Pioneering ethical, pasture-raised poultry and pure country eggs in Hyderabad. Nurturing healthy birds with natural grain forage, pure water, and zero antibiotics.
            </p>
            <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "20px" }}>
              <span style={{ fontSize: "11px", background: "rgba(197, 223, 163, 0.15)", color: "#c5dfa3", padding: "4px 10px", borderRadius: "14px", display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <ShieldCheck size={13} /> FSSAI Approved
              </span>
              <span style={{ fontSize: "11px", background: "rgba(197, 223, 163, 0.15)", color: "#c5dfa3", padding: "4px 10px", borderRadius: "14px", display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <Heart size={13} /> Humane Farm Certified
              </span>
            </div>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Instagram">
                IG
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Facebook">
                FB
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="YouTube">
                YT
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                style={{ background: "#25d366", color: "#fff" }}
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Farm & Products</h4>
            <ul className="footer-links">
              <li><Link href="/products">Pasture Desi Eggs</Link></li>
              <li><Link href="/products">Omega-3 Golden Eggs</Link></li>
              <li><Link href="/products">Free-Range Whole Chicken</Link></li>
              <li><Link href="/products">Farm Curry Cuts</Link></li>
              <li><Link href="/products">Kadaknath Heritage Bird</Link></li>
              <li><Link href="/products">Organic Poultry Compost</Link></li>
            </ul>
          </div>

          {/* Company & Support */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link href="/about">Our Farming Story</Link></li>
              <li><Link href="/products">Fresh Harvest Catalog</Link></li>
              <li><Link href="/services">B2B &amp; HORECA Supply</Link></li>
              <li><Link href="/contact">Book a Farm Tour</Link></li>
              <li><Link href="/contact">Customer Support &amp; FAQs</Link></li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="footer-col">
            <h4>Connect with Farm</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <MapPin size={17} />
                <span>Survey No. 42, Shankarpally Road, Near Gachibowli, Hyderabad, Telangana 501203</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={17} />
                <span>+91 98765 43210 / +91 98480 12345</span>
              </div>
              <div className="footer-contact-item">
                <Mail size={17} />
                <span>orders@msnfarms.com</span>
              </div>
              <div className="footer-contact-item">
                <Clock size={17} />
                <span>Daily Deliveries: 6:30 AM – 10:30 AM</span>
              </div>
            </div>

            {/* Newsletter Subscription */}
            <div style={{ marginTop: "22px" }}>
              <p style={{ fontSize: "12px", color: "#dbe7df", marginBottom: "8px", fontWeight: "600" }}>
                Subscribe for fresh harvest alerts & recipes:
              </p>
              {subscribed ? (
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#c5dfa3", fontSize: "12px", fontWeight: "600" }}>
                  <CheckCircle2 size={16} /> Thank you! You're subscribed to farm updates.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "6px" }}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    style={{
                      background: "rgba(255, 255, 255, 0.1)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      borderRadius: "20px",
                      padding: "8px 14px",
                      fontSize: "12px",
                      color: "#fff",
                      outline: "none",
                      flexGrow: 1,
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      background: "#c5dfa3",
                      color: "#0e2417",
                      border: 0,
                      borderRadius: "20px",
                      padding: "8px 14px",
                      fontSize: "12px",
                      fontWeight: "700",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    Join <Send size={12} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MSN Farms. All Rights Reserved. Reg. FSSAI No. 13621014000342.</span>
          <span>
            Naturally Raised with Care &amp; Integrity <b>♥</b> Fresh from Telangana Pastures
          </span>
        </div>
      </div>
    </footer>
  );
}
