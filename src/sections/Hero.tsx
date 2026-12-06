import { MapPin } from "lucide-react";
import HeroAtmosphere from "@/components/HeroAtmosphere";
import HeroTitle from "@/components/HeroTitle";
import Magnet from "@/components/react-bits/Magnet";

export default function Hero() {
  return (
    <section id="home" className="hero section-anchor">
      <HeroAtmosphere />
      <div className="hero-grid shell">
        <div className="hero-copy">
          <span className="hero-badge">
            <span className="badge-mark" />
            Technology-First Venture Studio
          </span>
          <HeroTitle />
          <p className="hero-description">
            A technology-first venture studio building and validating{" "}
            <strong>25 business models</strong> through rapid execution, real
            market testing, and disciplined learning.
          </p>
          <div className="hero-actions">
            <Magnet
              padding={24}
              magnetStrength={6}
              maxOffset={4}
              tilt={0}
              wrapperClassName="hero-magnet"
            >
              <a className="button" href="#what-we-do">
                How We Work
              </a>
            </Magnet>
            <a className="text-action" href="#challenge">
              The 25 Challenge
            </a>
          </div>
          <div className="hero-location">
            <MapPin size={15} />
            <span>Hyderabad, India</span>
            <span className="location-divider" />
            <span>Building with a global mindset</span>
          </div>
        </div>
      </div>
      <div className="hero-metrics shell">
        <div>
          <strong>
            25<span> business models</span>
          </strong>
          <p>A commitment to explore</p>
        </div>
        <div>
          <strong>
            2<span> founders</span>
          </strong>
          <p>Engineering meets entrepreneurship</p>
        </div>
        <div>
          <strong>
            ∞<span> opportunities</span>
          </strong>
          <p>Built on curiosity & execution</p>
        </div>
      </div>
    </section>
  );
}
