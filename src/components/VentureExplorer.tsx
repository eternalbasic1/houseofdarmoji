"use client";
import { useState } from "react";
import { ventures } from "@/lib/content";
import VentureCard from "./VentureCard";
const filters = ["All ventures", "Shipped", "In ideation"] as const;
export default function VentureExplorer() {
  const [filter, setFilter] =
    useState<(typeof filters)[number]>("All ventures");
  const visible = ventures.filter(
    (v) =>
      filter === "All ventures" ||
      (filter === "Shipped" ? !v.comingSoon : v.comingSoon),
  );
  return (
    <div className="venture-explorer">
      <div className="venture-toolbar">
        <div
          className="venture-filters"
          role="group"
          aria-label="Filter ventures"
        >
          {filters.map((value) => (
            <button
              key={value}
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {value}
              <span>
                {value === "All ventures"
                  ? "03"
                  : value === "Shipped"
                    ? "02"
                    : "01"}
              </span>
            </button>
          ))}
        </div>
        <span className="venture-result-count" role="status" aria-live="polite">
          {visible.length} {visible.length === 1 ? "venture" : "ventures"}
        </span>
      </div>
      <div className="venture-list">
        {visible.map((venture) => (
          <VentureCard key={venture.name} venture={venture} />
        ))}
      </div>
    </div>
  );
}
