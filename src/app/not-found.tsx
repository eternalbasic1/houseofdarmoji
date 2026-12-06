import Link from "next/link";
export default function NotFound() {
  return (
    <main className="shell section-pad">
      <span className="eyebrow">PAGE NOT FOUND</span>
      <h1
        style={{
          fontSize: "clamp(40px,7vw,80px)",
          letterSpacing: "-.05em",
          margin: "30px 0",
        }}
      >
        Back to what’s next.
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: 30 }}>
        This page isn’t part of the studio. Let’s take you home.
      </p>
      <Link className="button button-light" href="/">
        Return to the studio
      </Link>
    </main>
  );
}
