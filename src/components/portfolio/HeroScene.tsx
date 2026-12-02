import { ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

const Scene3D = lazy(() => import("./Scene3D"));

function StaticCore() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden>
      <div className="relative size-56 sm:size-72">
        <div className="absolute inset-0 rounded-full border border-primary/30" />
        <div className="absolute inset-8 rotate-45 rounded-[2rem] border border-accent/40" />
        <div className="absolute inset-16 rounded-full gradient-primary opacity-70 blur-sm" />
      </div>
    </div>
  );
}

function LiveScene() {
  const mobile = useIsMobile();
  const [supported, setSupported] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    setSupported(Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl")));
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const change = () => setReduced(media.matches);
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);

  if (!supported) return <StaticCore />;
  return (
    <div className="absolute inset-0" data-scene-ready={ready ? "true" : undefined}>
      {!ready && <StaticCore />}
      <Suspense fallback={null}>
        <Scene3D compact={mobile} reduced={reduced} onReady={() => setReady(true)} />
      </Suspense>
    </div>
  );
}

export function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <ClientOnly fallback={<StaticCore />}>
        <LiveScene />
      </ClientOnly>
    </div>
  );
}