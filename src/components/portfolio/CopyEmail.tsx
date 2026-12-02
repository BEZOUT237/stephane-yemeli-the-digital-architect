import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { profile } from "@/lib/portfolio";
import { useCopy } from "./Copy";

export function CopyEmail() {
  const c = useCopy();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2500);
  };
  return (
    <div>
      <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm font-medium transition-colors hover:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        {state === "copied" ? <Check className="size-4 text-primary" /> : <Copy className="size-4" />}
        {state === "copied" ? c.copied : c.copy}
      </button>
      <p className="sr-only" aria-live="polite">{state === "copied" ? c.copied : state === "failed" ? c.failed : ""}</p>
      {state === "failed" && <p className="mt-2 text-xs text-muted-foreground">{c.failed}</p>}
    </div>
  );
}