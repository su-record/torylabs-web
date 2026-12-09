"use client";
// The two things a visitor copies from the Pic Style page: the line that installs the mini-app in a
// Pickle chat, and the repository address. Both show the text as it will be pasted, so a blocked
// clipboard still leaves a way out.
import { useState } from "react";

export type CopyItem = { id: string; label: string; note: string; text: string; variant: "primary" | "quiet" };
export type CopyLabels = { copy: string; copied: string; failed: string };

function CopyButton({ item, labels, state, onClick, big }: {
  item: CopyItem; labels: CopyLabels; state?: "copied" | "failed"; onClick: () => void; big: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={big
        ? "inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--fg)] px-6 py-3.5 text-sm font-medium text-[var(--bg)] shadow-[0_10px_24px_-12px_rgba(91,75,214,.55)] transition hover:bg-[#2a2a33]"
        : "inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-white px-5 py-2.5 text-sm font-medium transition hover:border-[#cfcfd8] hover:bg-[#f5f5f8]"}
      aria-label={`${labels.copy}: ${item.label}`}
    >
      {state === "copied" ? (
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="7" y="7" width="9" height="9" rx="2" /><path d="M13 4.5A1.5 1.5 0 0 0 11.5 3h-6A2.5 2.5 0 0 0 3 5.5v6A1.5 1.5 0 0 0 4.5 13" /></svg>
      )}
      {state === "copied" ? labels.copied : labels.copy}
    </button>
  );
}

export default function PicStyleCopy({ items, labels }: { items: readonly CopyItem[]; labels: CopyLabels }) {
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
    <div className="grid min-w-0 gap-4">
      {items.map((item) => {
        const state = states[item.id];
        const primary = item.variant === "primary";
        return (
          <article
            key={item.id}
            className={primary
              ? "surface relative min-w-0 max-w-full overflow-hidden rounded-3xl p-6 sm:p-8"
              : "min-w-0 max-w-full rounded-2xl border border-[var(--line)] bg-[#f7f7fa] p-5 sm:p-6"}
          >
            {primary && <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--glow)] to-transparent opacity-60" />}
            <p className="font-mono text-[11px] tracking-[.14em] text-[var(--accent)]">{item.label}</p>
            {/* The text is a URL or a URL-heavy line: `anywhere` keeps the block's min-content one
                character, so neither the card nor the grid column can grow past the viewport. */}
            <p className="mt-4 max-w-full min-w-0 select-all overflow-x-auto rounded-xl border border-[var(--line)] bg-white px-4 py-3 font-mono text-[12.5px] leading-6 break-words [overflow-wrap:anywhere] whitespace-pre-wrap">
              {item.text}
            </p>
            <div className="mt-4">
              <CopyButton item={item} labels={labels} state={state} onClick={() => copy(item)} big={primary} />
            </div>
            <p className="mt-4 text-sm leading-relaxed break-words text-[var(--muted)]">{item.note}</p>
            <span role="status" aria-live="polite" className="sr-only">{state === "copied" ? labels.copied : ""}</span>
            {state === "failed" && <p role="alert" className="mt-3 text-sm leading-relaxed break-words">{labels.failed}</p>}
          </article>
        );
      })}
    </div>
  );
}
