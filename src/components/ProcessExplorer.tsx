import { Plus } from "lucide-react";
import { steps } from "@/lib/content";
export default function ProcessExplorer() {
  return (
    <div className="process-explorer">
      <div className="process-lead">
        <span className="eyebrow">The validation framework</span>
        <p>
          Real problems.
          <br />
          Working products.
          <br />
          <em>Decisions with evidence.</em>
        </p>
        <span className="process-caption">
          Explore each stage of our process.
        </span>
      </div>
      <div className="process-accordion">
        {steps.map((step, i) => (
          <details name="validation-framework" key={step.num} open={i === 0}>
            <summary>
              <span className="step-number">{step.num}</span>
              <h3>{step.title}</h3>
              <Plus size={20} />
            </summary>
            <p>{step.desc}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
