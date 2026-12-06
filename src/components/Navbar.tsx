"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
const links = [
  ["What We Do", "what-we-do"],
  ["Story", "story"],
  ["Team", "team"],
  ["Challenge", "challenge"],
  ["Philosophy", "philosophy"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    for (const [, id] of [...links, ["Contact", "contact"], ["Home", "home"]]) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);
  return (
    <header className="site-header">
      <div className="nav-inner shell">
        <a className="wordmark" href="#home" aria-label="House of Darmoji home">
          <span className="brand-symbol">
            <Image src="/logo.png" width={35} height={35} alt="" priority />
          </span>
          <span>
            House of <strong>Darmoji</strong>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([name, id]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-label={name}
              aria-current={active === id ? "location" : undefined}
            >
              <span className="nav-roll" aria-hidden="true">
                <span>{name}</span>
                <span>{name}</span>
              </span>
            </a>
          ))}
        </nav>
        <a className="button button-small nav-contact" href="#contact">
          Get in touch
        </a>
        <button
          ref={toggleRef}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav shell"
          aria-label="Mobile navigation"
        >
          {[...links, ["Get in touch", "contact"]].map(([name, id], index) => (
            <a
              key={id}
              style={{ animationDelay: `${index * 35}ms` }}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
