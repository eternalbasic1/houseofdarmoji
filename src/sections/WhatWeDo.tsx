import { CheckCircle2 } from "lucide-react";
import ProcessExplorer from "@/components/ProcessExplorer";
import SectionHeading from "@/components/SectionHeading";

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="section section-anchor">
      <div className="shell">
        <div className="intro-grid">
          <div>
            <SectionHeading
              label="What We Do"
              title={
                <>
                  Venture Building
                  <br />
                  <span>Through Execution</span>
                </>
              }
            />
            <div className="prose">
              <p>
                House of Darmoji operates as a small, technology-first venture
                studio. We design, build, and validate business models using
                rapid product development, real customer feedback, and
                data-driven decision making.
              </p>
              <p>
                Each venture follows a structured validation framework —
                designed to test ideas quickly, minimise wasted effort, and
                maximise learning from every experiment.
              </p>
            </div>
          </div>
          <aside className="surface objective-panel">
            <span className="eyebrow">Our Objective</span>
            <h3>
              Identify scalable opportunities and build ventures that create
              lasting value — through disciplined experimentation, not
              guesswork.
            </h3>
            <ul className="objective-list">
              {[
                "Real Market Testing",
                "Rapid MVP Cycles",
                "Data-Driven Decisions",
                "Tech as Leverage",
              ].map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
        <ProcessExplorer />
      </div>
    </section>
  );
}
