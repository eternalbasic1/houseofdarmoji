import {
  Code2,
  Handshake,
  Building2,
  MessageCircle,
  Mail,
  MapPin,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
const opportunities = [
  { icon: Handshake, label: "Partnership Opportunities" },
  { icon: Code2, label: "Technical Consulting" },
  { icon: Building2, label: "Business Collaboration" },
  { icon: MessageCircle, label: "Start a Conversation" },
];

export default function Contact() {
  return (
    <section id="contact" className="section section-alternate section-anchor">
      <div className="shell">
        <SectionHeading
          label="Get In Touch"
          title={
            <>
              Start a <span>Conversation</span>
            </>
          }
          description="Open to partnerships, collaborations, and new venture opportunities. We respond to every message."
        />
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-detail">
              <span className="icon-tile">
                <Mail size={21} />
              </span>
              <div>
                <span>Email</span>
                <a href="mailto:support@houseofdarmoji.com">
                  support@houseofdarmoji.com
                </a>
              </div>
            </div>
            <div className="contact-detail">
              <span className="icon-tile">
                <MessageCircle size={21} />
              </span>
              <div>
                <span>Availability</span>
                <p>
                  Open to partnerships, collaborations, and new venture
                  opportunities
                </p>
              </div>
            </div>
            <div className="contact-detail">
              <span className="icon-tile">
                <MapPin size={21} />
              </span>
              <div>
                <span>Based In</span>
                <p>Hyderabad, India</p>
              </div>
            </div>
            <div className="interest-panel">
              <h3>Areas of Interest</h3>
              <div className="interest-grid">
                {opportunities.map(({ icon: Icon, label }) => (
                  <div key={label}>
                    <Icon size={17} />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
