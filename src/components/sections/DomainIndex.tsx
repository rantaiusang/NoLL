
import Link from "next/link";
import {
  Atom,
  Binary,
  BrainCircuit,
  Code,
  Globe,
  KeyRound,
  ShieldCheck,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { domains } from "@/content/expertise";

const icons: Record<string, LucideIcon> = {
  "quantum-advanced-computing": Atom,
  "ai-crypto-emerging": BrainCircuit,
  "digital-engineering": Code,
  "technology-services": Globe,

  "computer-science": Binary,
  "software-engineering": Code,
  "web-development": Globe,
  cybersecurity: ShieldCheck,
  cryptography: KeyRound,
  "post-quantum-cryptography": Waypoints,
  "quantum-computing": Atom,
  "artificial-intelligence": BrainCircuit,
};

export function DomainIndex({
  detailed = false,
}: {
  detailed?: boolean;
}) {
  const Heading = detailed ? "h2" : "h3";

  return (
    <ul className="border-t border-line">
      {domains.map((domain) => {
        const Icon = icons[domain.slug] ?? Code;

        const content = (
          <>
            <Icon
              aria-hidden
              className="mt-1 size-5 text-blue"
              strokeWidth={1.5}
            />

            <div className="min-w-0">
              <Heading className="text-lg font-semibold md:text-xl">
                {domain.name}
              </Heading>

              <p className="mt-1 max-w-[62ch] text-secondary">
                {domain.summary}
              </p>

              {detailed && (
                <ul
                  aria-label={`${domain.name} topics`}
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {domain.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded border border-line px-2.5 py-1 font-mono text-xs text-secondary"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="col-start-2 md:col-start-3 md:justify-self-end">
              <StatusBadge label={domain.level} />
            </div>
          </>
        );

        const row =
          "grid grid-cols-[1.25rem_1fr] items-start gap-x-4 gap-y-3 py-6 md:grid-cols-[1.25rem_1fr_11rem]";

        return (
          <li
            key={domain.slug}
            id={detailed ? domain.slug : undefined}
            className="scroll-mt-20 border-b border-line"
          >
            {detailed ? (
              <div className={row}>{content}</div>
            ) : (
              <Link
                href={`/expertise#${domain.slug}`}
                className={`${row} transition-colors hover:bg-surface md:px-3`}
              >
                {content}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
