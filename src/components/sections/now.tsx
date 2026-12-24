import type { CSSProperties } from "react";
import { ArrowUpRight, GitBranch } from "lucide-react";
import { Section } from "@/components/section";
import { contribution, hackathon } from "@/content/portfolio";

type NowItem = {
  name: string;
  event: string;
  status: string;
  description: string;
  tags: readonly string[];
  href: string;
  updated: string;
  glow: string;
  eyebrow: string;
  command: string;
  linkLabel: string;
};

const items: NowItem[] = [
  {
    ...hackathon,
    eyebrow: `on branch ${hackathon.event.toLowerCase()}`,
    command: "git checkout",
    linkLabel: "open the repository on GitHub",
  },
  {
    ...contribution,
    linkLabel: "open the pull request on GitHub",
  },
];

function NowCard({ item }: { item: NowItem }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${item.name} — ${item.linkLabel}`}
      style={{ "--glow": item.glow } as CSSProperties}
      className="group block rounded-2xl border border-line bg-surface p-2 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-foreground/20"
    >
      <div className="project-art relative h-[142px] overflow-hidden rounded-xl border border-line/70 sm:h-[156px]">
        <div className="art-grid absolute inset-0 opacity-70" aria-hidden="true" />

        <div className="absolute inset-0 flex flex-col justify-between p-4">
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 font-mono text-[10px] text-foreground/45">
              <GitBranch className="size-3.5" aria-hidden="true" />
              {item.eyebrow}
            </span>
            <span className="font-mono text-[10px] text-foreground/35">
              updated {item.updated}
            </span>
          </div>

          <div className="flex items-end justify-between gap-4">
            <p className="font-mono text-[13px] text-foreground/80 sm:text-[14px]">
              <span className="text-[var(--glow)]">$</span> {item.command}{" "}
              <span className="animate-pulse text-[var(--glow)]">_</span>
            </p>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      <div className="px-2 pb-2 pt-5 sm:px-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[9.5px] lowercase tracking-[0.04em] text-accent">
            {item.status}
          </span>
          <span className="label-mono">{item.event}</span>
        </div>

        <h3 className="mt-3 text-[19px] font-medium tracking-[-0.02em]">{item.name}</h3>
        <p className="mt-2 max-w-[58ch] text-[13px] leading-[1.7] text-muted">
          {item.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded border border-line px-1.5 py-0.5 font-mono text-[9.5px] text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </a>
  );
}

export function NowSection() {
  return (
    <Section
      id="now"
      index="04"
      label="now"
      aside={
        <span className="inline-flex items-center gap-1.5 text-accent">
          <span className="status-dot" aria-hidden="true" />
          building
        </span>
      }
    >
      <div className="space-y-6">
        {items.map((item) => (
          <NowCard key={item.name} item={item} />
        ))}
      </div>
    </Section>
  );
}
