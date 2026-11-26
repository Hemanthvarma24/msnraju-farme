"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Send, MessageCircle, CheckCircle2, Sparkles } from "lucide-react";

function ContactFormInner() {
  const searchParams = useSearchParams();
  const defaultProduct = searchParams.get("product") || searchParams.get("service") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("");
  const [interest, setInterest] = useState(defaultProduct || "Country Desi Eggs");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const waText = encodeURIComponent(
    `Hello MSN Farms!\nName: ${name || "Customer"}\nPhone: ${phone}\nArea/Location: ${area}\nInterested In: ${interest}\nMessage: ${message || "Please share availability and delivery slots."}`
  );

  return (
    <form className="contact-form-enhanced" onSubmit={handleSubmit}>
      <div>
        <h3 style={{ font: "700 24px 'Playfair Display', serif", color: "var(--primary-deep)", marginBottom: "6px" }}>
          Send an Order or Inquiry
        </h3>
        <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
          Fill in your details below or send directly through WhatsApp for immediate confirmation.
        </p>
      </div>

      {submitted ? (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "20px 0" }}>
          <div className="form-success-alert">
            <CheckCircle2 size={22} style={{ flexShrink: 0 }} />
            <div>
              <b style={{ display: "block" }}>Inquiry Received Successfully!</b>
              <span>Our farm operations team will review your request and call/WhatsApp you within 2 hours.</span>
            </div>
          </div>

          <a
            href={`https://wa.me/919876543210?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            style={{ width: "100%", justifyContent: "center" }}
          >
            <MessageCircle size={18} /> Open Details in WhatsApp Now
          </a>

          <button
            type="button"
            className="btn btn-outline"
            style={{ color: "var(--primary-deep)", borderColor: "var(--border-light)" }}
            onClick={() => setSubmitted(false)}
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <>
          <div className="form-row">
            <div className="form-group">
              <label>Your Full Name *</label>
              <input
                className="form-input"
                required
                placeholder="e.g. Rajesh Kumar"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Phone / WhatsApp *</label>
              <input
                className="form-input"
                required
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email Address</label>
              <input
                className="form-input"
                type="email"
                placeholder="rajesh@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Delivery Area / Colony *</label>
              <input
                className="form-input"
                required
                placeholder="e.g. Gachibowli / Banjara Hills"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>I Am Interested In *</label>
            <select
              className="form-select"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
            >
              <option value="Country Desi Eggs">Pasture-Raised Country Desi Eggs</option>
              <option value="Omega-3 Golden Eggs">Golden Yolk Omega-3 Farm Eggs</option>
              <option value="Tender Whole Chicken">Tender Free-Range Whole Chicken</option>
              <option value="Farm Curry Cut">Farm Fresh Curry Cut Chicken</option>
              <option value="Kadaknath Bird">Heritage Kadaknath Chicken</option>
              <option value="Weekly Subscription">Weekly Doorstep Household Subscription</option>
              <option value="B2B Wholesale">B2B Restaurant / Bakery Wholesale Supply</option>
              <option value="Farm Tour">Weekend Guided Farm Tour Booking</option>
              <option value="Organic Compost">Organic Poultry Compost Manure</option>
            </select>
          </div>

          <div className="form-group">
            <label>Specific Quantities or Special Requests</label>
            <textarea
              className="form-textarea"
              rows={4}
              placeholder="e.g. Need 2 dozen desi eggs and 1 kg curry cut every Tuesday morning..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginTop: "10px" }}>
            <button className="btn btn-dark" type="submit" style={{ flexGrow: 1 }}>
              Submit Order Inquiry <Send size={15} />
            </button>
            <a
              href={`https://wa.me/919876543210?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={18} /> Quick WhatsApp
            </a>
          </div>
        </>
      )}
    </form>
  );
}

export default function ContactForm() {
  return (
    <Suspense fallback={<div className="contact-form-enhanced">Loading form...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
