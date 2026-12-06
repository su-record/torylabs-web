"use client";
// The three things a visitor copies from the AI Connect page: the repository address, the line
// that installs the mini-app in a Pickle chat, and the prompt that hands the repository to another
// AI app. Each shows the text as it will be pasted, so a blocked clipboard still has a way out.
import { useState } from "react";

export type CopyItem = { id: string; label: string; note: string; text: string };
export type CopyLabels = { copy: string; copied: string; failed: string };

export default function AiConnectCopy({ items, labels }: { items: readonly CopyItem[]; labels: CopyLabels }) {
  const [states, setStates] = useState<Record<string, "copied" | "failed" | undefined>>({});
  const copy = async (item: CopyItem) => {
    try {
      await navigator.clipboard.writeText(item.text);
      setStates((s) => ({ ...s, [item.id]: "copied" }));
    } catch {
      setStates((s) => ({ ...s, [item.id]: "failed" }));
    }
  };
  return (
    <div className="grid gap-4">
      {items.map((item) => {
        const state = states[item.id];
        return (
          <article key={item.id} className="surface rounded-2xl p-6">
            <h3 className="font-semibold">{item.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{item.note}</p>
            <p className="mt-4 max-w-full select-all whitespace-pre-wrap break-words rounded-xl border border-[var(--line)] bg-[#f7f7fa] px-4 py-3 font-mono text-[12.5px] leading-6">{item.text}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <button type="button" onClick={() => copy(item)} className="rounded-full bg-[var(--fg)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition hover:bg-[#2a2a33]">
                {state === "copied" ? labels.copied : labels.copy}
              </button>
              <span role="status" aria-live="polite" className="sr-only">{state === "copied" ? labels.copied : ""}</span>
              {state === "failed" && <p role="alert" className="text-sm leading-relaxed">{labels.failed}</p>}
            </div>
          </article>
        );
      })}
    </div>
  );
}
