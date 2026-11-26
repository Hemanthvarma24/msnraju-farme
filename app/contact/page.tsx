import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  Sparkles,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { PageHero3D, Scroll3DReveal } from "@/components/Scroll3DAnimations";

export default function ContactPage() {
  return (
    <main>
      {/* 3D Parallax Page Hero */}
      <PageHero3D
        eyebrow={
          <span className="inline-flex items-center gap-2">
            <Sparkles size={13} /> WE LOVE HEARING FROM CONSCIOUS FOODIES
          </span>
        }
        title="Let's start a wholesome"
        highlight="farm conversation."
        description="Whether you want daily household fresh drops, commercial restaurant wholesale supply, or want to schedule a family farm walk—we are here for you."
        bgImage="/images/farm-aerial-pasture.jpg"
        badge={{ label: "SHANKARPALLY, HYDERABAD", value: "25 Mins from Gachibowli" }}
      />

      {/* Contact Layout */}
      <section className="section container">
        <div className="contact-layout-enhanced">
          {/* Info Side */}
          <Scroll3DReveal>
            <div className="contact-info-panel">
              <SectionHeading
                eyebrow="REACH OUT TO OUR TEAM"
                title="Fresh Produce, Friendly People"
                text="Our farm office is open daily. Reach us directly via call, WhatsApp, or drop by our farm gate in Shankarpally."
                className="text-left"
              />

              {/* Farm Welcome Photo Banner */}
              <div
                style={{
                  position: "relative",
                  height: "170px",
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-sm)",
                  border: "1px solid var(--border-light)",
                }}
              >
                <img
                  src="/images/pasture-harvest-eggs.jpg"
                  alt="MSN Farms entrance and morning harvest"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(to right, rgba(14, 36, 23, 0.92) 0%, rgba(14, 36, 23, 0.35) 100%)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "24px",
                    color: "#fff",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: "800",
                      color: "#c5dfa3",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    VISITING OUR TELANGANA FARM
                  </span>
                  <b style={{ font: "700 20px 'Playfair Display', serif", marginTop: "2px" }}>
                    Gates Open Daily for Morning Harvest
                  </b>
                  <p style={{ fontSize: "12px", color: "#dbe7df", marginTop: "4px" }}>
                    25 minutes drive from Gachibowli &amp; Financial District.
                  </p>
                </div>
              </div>

              <div className="contact-cards-grid">
                <div className="contact-card-box">
                  <MapPin size={24} />
                  <b>Farm Location</b>
                  <p>
                    Survey No. 42, Shankarpally Road, Near Gachibowli, Hyderabad, Telangana 501203
                  </p>
                </div>

                <div className="contact-card-box">
                  <Phone size={24} />
                  <b>Direct Call</b>
                  <p>
                    +91 98765 43210
                    <br />
                    +91 98480 12345
                  </p>
                </div>

                <div className="contact-card-box">
                  <MessageCircle size={24} />
                  <b>WhatsApp Desk</b>
                  <p>
                    +91 98765 43210
                    <br />
                    <small>Average reply under 15 minutes</small>
                  </p>
                </div>

                <div className="contact-card-box">
                  <Clock size={24} />
                  <b>Operations Hours</b>
                  <p>
                    Mon–Sat: 7:00 AM – 7:00 PM
                    <br />
                    Sunday Farm Walks: 8 AM – 11 AM
                  </p>
                </div>
              </div>

              {/* Map Visual Card */}
              <div
                style={{
                  borderRadius: "var(--radius-lg)",
                  overflow: "hidden",
                  border: "1px solid var(--border-light)",
                  boxShadow: "var(--shadow-sm)",
                  background: "#fff",
                }}
              >
                <div
                  style={{
                    height: "200px",
                    background:
                      "linear-gradient(rgba(14, 36, 23, 0.45), rgba(14, 36, 23, 0.72)), url('/images/hero-pasture-chickens.jpg') center/cover",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    gap: "8px",
                    textAlign: "center",
                    padding: "20px",
                  }}
                >
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "50%",
                      background: "#fff",
                      color: "var(--primary-deep)",
                      display: "grid",
                      placeItems: "center",
                      boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
                    }}
                  >
                    <MapPin size={24} color="var(--primary-leaf)" />
                  </div>
                  <b style={{ fontSize: "18px" }}>MSN Farms Sanctuary</b>
                  <span style={{ fontSize: "12px", color: "#dbe7df" }}>
                    Shankarpally Road, 25 mins from Financial District, Hyderabad
                  </span>
                </div>

                <div
                  style={{
                    padding: "18px 24px",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "12px",
                    justifyContent: "space-between",
                    alignItems: "center",
                    background: "var(--cream-bg)",
                  }}
                >
                  <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                    Visiting for farm walk? Free parking available.
                  </span>
                  <a
                    href="https://maps.google.com/?q=Hyderabad,Telangana"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark"
                    style={{ padding: "8px 18px", fontSize: "12px" }}
                  >
                    <Navigation size={14} /> Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </Scroll3DReveal>

          {/* Form Side */}
          <Scroll3DReveal delay={0.1}>
            <ContactForm />
          </Scroll3DReveal>
        </div>
      </section>
    </main>
  );
}
