import { RefreshCw, Cpu, TrendingUp, Globe } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { principles } from "@/lib/content";
const principleIcons = [RefreshCw, Cpu, TrendingUp, Globe];

export default function Philosophy() {
  return (
    <section id="philosophy" className="section section-anchor">
      <div className="shell">
        <SectionHeading
          label="Our Philosophy"
          title={
            <>
              Principles That <span>Guide Our Work</span>
            </>
          }
          description="Our technical background shapes how we approach every decision. These four principles underpin every venture we build — from the first prototype to the final decision to scale or move on."
          centered
        />
        <div className="principle-grid">
          {principles.map((principle, i) => {
            const Icon = principleIcons[i];
            return (
              <article className="surface principle-card" key={principle.title}>
                <span className="icon-tile">
                  <Icon size={22} />
                </span>
                <h3>{principle.title}</h3>
                <p>{principle.desc}</p>
              </article>
            );
          })}
        </div>
        <figure className="philosophy-quote">
          <blockquote>
            Entrepreneurship, approached with the rigour of engineering, becomes
            a repeatable process. That is exactly what we are building here.
          </blockquote>
          <figcaption>House of Darmoji</figcaption>
        </figure>
      </div>
    </section>
  );
}
