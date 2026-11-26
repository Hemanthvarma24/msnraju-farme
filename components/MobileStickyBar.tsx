"use client";

import { MessageCircle, Phone } from "lucide-react";

export default function MobileStickyBar() {
  return (
    <aside className="mobile-sticky-bar" aria-label="Quick contact bar">
      <div className="mobile-bar-actions">
        <a
          href="https://wa.me/919876543210?text=Hi%20MSN%20Farms%2C%20I%20would%20like%20to%20order%20farm-fresh%20poultry%20and%20eggs"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
          style={{ padding: "10px 14px", fontSize: "13px" }}
        >
          <MessageCircle size={17} /> WhatsApp Order
        </a>
        <a
          href="tel:+919876543210"
          className="btn btn-dark"
          style={{ padding: "10px 14px", fontSize: "13px" }}
        >
          <Phone size={16} /> Call +91 98765
        </a>
      </div>
    </aside>
  );
}
