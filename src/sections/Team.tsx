import { BriefcaseBusiness } from "lucide-react";
import Image from "next/image";
import PortraitReveal from "@/components/PortraitReveal";
import SectionHeading from "@/components/SectionHeading";
import { founders } from "@/lib/content";

export default function Team() {
  return (
    <section id="team" className="section section-anchor">
      <div className="shell">
        <SectionHeading
          label="The Team"
          title={
            <>
              Meet the <span>Founders</span>
            </>
          }
          description="Two cousins united by technology, fuelled by ambition, and determined to make their mark on the business world — one venture at a time."
          centered
        />
        <div className="founder-grid">
          {founders.map((member) => (
            <article className="surface founder-card" key={member.name}>
              <PortraitReveal>
                <Image
                  src={member.photo}
                  alt={`${member.name} ${member.surname}`}
                  fill
                  quality={95}
                  sizes="(max-width: 740px) 85vw, (max-width: 1200px) 42vw, 480px"
                />
              </PortraitReveal>
              <div className="founder-top">
                <div>
                  <span className="founder-label">{member.position}</span>
                  <h3>
                    {member.name}
                    <br />
                    {member.surname}
                  </h3>
                </div>
              </div>
              <p className="founder-role">{member.role}</p>
              <p className="founder-bio">{member.bio}</p>
              <div className="tag-list">
                {member.tags.map((tag) => (
                  <span className="tag" key={tag.label}>
                    {tag.label}
                  </span>
                ))}
              </div>
              <div className="founder-socials">
                {member.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} on ${social.label} (opens in a new tab)`}
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="team-bottom">
          <div>
            <BriefcaseBusiness size={21} />
            <div>
              <h3>Growing the Team</h3>
              <p>More people joining soon.</p>
            </div>
          </div>
          <div>
            <h3>Better Together</h3>
            <p>
              Industry experience meets academic curiosity. Practical execution
              meets fresh perspective. Together, we cover more ground — and
              learn faster.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
