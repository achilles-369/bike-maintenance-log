import { IntervalCard } from "@/components/dashboard/interval-card";
import type { IntervalStatus } from "@/types/dashboard";

type IntervalListProps = {
  intervals: IntervalStatus[];
};

export function IntervalList({ intervals }: IntervalListProps) {
  return (
    <section>
      <h2 className="text-lg font-semibold tracking-tight">交換後の走行距離</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {intervals.map((interval) => (
          <IntervalCard key={interval.workType} interval={interval} />
        ))}
      </div>
    </section>
  );
}
