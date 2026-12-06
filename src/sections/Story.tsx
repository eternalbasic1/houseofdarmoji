import { Zap, TrendingUp, Target } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { pillars } from "@/lib/content";
const pillarIcons = [Zap, TrendingUp, Target];

export default function Story() {
  return (
    <section id="story" className="section section-alternate section-anchor">
      <div className="shell story-grid">
        <div>
          <SectionHeading
            label="Our Story"
            title={
              <>
                From Tech to <span>Business</span>
              </>
            }
          />
          <div className="prose">
            <p>
              We come from technical backgrounds rather than traditional
              business lineages — two <strong>engineers from India</strong> who
              chose to enter the business world through experimentation,
              execution, and disciplined learning rather than waiting for the
              perfect opportunity.
            </p>
            <p>
              Starting without prior business experience, we set ourselves an
              ambitious challenge: explore{" "}
              <strong>25 different business models</strong>, validate each
              through real market interaction, and ultimately build ventures
              that create genuine and lasting value.
            </p>
            <p>
              Every venture — successful or not — sharpens our understanding of
              markets, customers, and sustainable business design. We are not
              simply engineering our way to success; we are building the
              instincts and frameworks that make great entrepreneurs.
            </p>
          </div>
        </div>
        <div className="pillar-list">
          {pillars.map((pillar, i) => {
            const Icon = pillarIcons[i];
            return (
              <article className="surface pillar-card" key={pillar.title}>
                <span className="icon-tile">
                  <Icon size={22} />
                </span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
