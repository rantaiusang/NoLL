import { Reveal } from "@/components/ui/Reveal";
import { currentStage, roadmap } from "@/content/roadmap";
import { cn } from "@/lib/utils";

export function Roadmap() {
  return (
    <>
      <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {roadmap.map((stage, index) => {
          const current = stage.number === currentStage;
          return (
            <li key={stage.number}>
              <Reveal delay={index * 0.08} className="h-full">
                <div className={cn("relative h-full rounded-lg border bg-bg p-6", current ? "border-blue" : "border-line")}>
                  <div aria-hidden className="flex items-center gap-2">
                    <span className={cn("size-2.5 rotate-45", current ? "bg-cyan" : "border border-control")} />
                    <span className={cn("h-px flex-1", current ? "bg-blue" : "bg-line")} />
                  </div>
                  <p className="mt-5 font-mono text-sm text-muted">
                    Stage {stage.number}
                    {current && <span className="text-cyan"> · Current focus</span>}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold leading-7">{stage.title}</h3>
                  <ul className="mt-4 space-y-2 text-secondary">
                    {stage.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span aria-hidden className="mt-[0.7rem] h-px w-2 shrink-0 bg-control" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
      <p className="mt-6 font-mono text-sm text-muted">These are development goals, not completed achievements.</p>
    </>
  );
}
