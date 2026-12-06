import { CheckCircle2, Clock3 } from "lucide-react";
import { ventures } from "@/lib/content";
export default function VentureCard({
  venture,
}: {
  venture: (typeof ventures)[number];
}) {
  return (
    <article
      className={`venture-card${venture.comingSoon ? " venture-pending" : ""}`}
    >
      <div className="venture-index">
        {venture.comingSoon ? <span>—</span> : venture.number}
        <span className="venture-category-label">
          {venture.comingSoon ? "EXPLORING" : venture.category}
        </span>
      </div>
      <div className="venture-main">
        <div className="venture-title-row">
          <h3>{venture.name}</h3>
          <span
            className={`status ${venture.comingSoon ? "status-pending" : "status-shipped"}`}
          >
            {venture.comingSoon ? (
              <Clock3 size={14} />
            ) : (
              <CheckCircle2 size={14} />
            )}{" "}
            {venture.status}
          </span>
        </div>
        <p className="venture-tagline">{venture.tagline}</p>
        <p className="venture-description">{venture.description}</p>
        {venture.highlights.length > 0 && (
          <ul className="venture-highlights">
            {venture.highlights.map((highlight) => (
              <li key={highlight}>
                <span />
                {highlight}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="venture-action">
        {venture.url ? (
          <a
            className="button button-secondary"
            href={venture.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit website
            <span className="sr-only">
              {" "}
              for {venture.name} (opens in a new tab)
            </span>
          </a>
        ) : (
          <span className="next-caption">
            Research.
            <br />
            Build.
            <br />
            Validate.
          </span>
        )}
      </div>
    </article>
  );
}
