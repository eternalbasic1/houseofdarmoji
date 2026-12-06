"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const WebThreads = dynamic(() => import("./react-bits/WebThreads"), {
  ssr: false,
});

export default function HeroAtmosphere() {
  const [running, setRunning] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setRunning(!reduced.matches);
    update();
    reduced.addEventListener("change", update);
    return () => reduced.removeEventListener("change", update);
  }, []);
  return (
    <>
      <div className="hero-atmosphere" aria-hidden="true">
        {running && (
          <WebThreads
            colors={["#896ABD", "#b7a0d6", "#ddc8a3"]}
            coreColor="#ece0f9"
            threadCount={5}
            speed={0.13}
            spread={0.16}
            frequency={4}
            position={0.5}
            pinch={0.65}
            angle={-12}
            glow={0.035}
            brightness={0.68}
            opacity={0.8}
            thickness={1.25}
            taper={0.5}
            mouseInteraction
            mouseStrength={0.3}
            pulseOnClick
            pulses={0.12}
            intro
            grain={0.015}
            dpr={1.25}
          />
        )}
      </div>
    </>
  );
}
