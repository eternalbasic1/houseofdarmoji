import {
  Package,
  ShoppingCart,
  Globe,
  Users,
  BarChart3,
  Cpu,
  LockKeyhole,
  Layers,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import VentureExplorer from "@/components/VentureExplorer";
import { categories } from "@/lib/content";
const categoryIcons = [
  Package,
  ShoppingCart,
  Globe,
  Users,
  BarChart3,
  Cpu,
  LockKeyhole,
  Layers,
];

export default function Challenge() {
  return (
    <section
      id="challenge"
      className="section section-alternate section-anchor"
    >
      <div className="shell">
        <div className="challenge-intro">
          <div>
            <SectionHeading
              label="The 25 Challenge"
              title={
                <>
                  <span className="challenge-numeral">25</span> Business Models
                  <br />
                  <span>to Build & Validate</span>
                </>
              }
            />
            <p className="prose">
              Our goal is to systematically explore 25 different business models
              across industries. Not every venture will succeed — but each will
              generate insight that improves the next.
            </p>
          </div>
          <div className="challenge-aside">
            <p>
              Each venture follows a structured validation framework — designed
              to test ideas quickly while minimising risk and maximising
              learning.
            </p>
            <div className="category-grid">
              {categories.map((category, i) => {
                const Icon = categoryIcons[i];
                return (
                  <span className="category-item" key={category.label}>
                    <Icon size={17} />
                    {category.label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
        <div className="surface challenge-progress">
          <div>
            <h3>Venture Progress</h3>
            <p>Actively in progress — each venture builds on the last</p>
          </div>
          <div className="progress-summary">
            <strong>
              2 <span>/ 25</span>
            </strong>
            <span>Ventures shipped</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Venture progress: 2 shipped of 25"
            aria-valuenow={2}
            aria-valuemin={0}
            aria-valuemax={25}
          >
            <span />
          </div>
          <div className="progress-endpoints">
            <span>Start</span>
            <span>25 Ventures</span>
          </div>
        </div>
        <div id="ventures" className="venture-heading section-anchor">
          <div>
            <span className="eyebrow">Ventures Launched</span>
            <h3>Built, deployed, and in the world.</h3>
          </div>
          <span className="tag">2 shipped ventures</span>
        </div>
        <VentureExplorer />
      </div>
    </section>
  );
}
