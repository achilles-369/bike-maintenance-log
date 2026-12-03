import type { IntervalStatus } from "@/types/dashboard";

type IntervalCardProps = {
  interval: IntervalStatus;
};

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${year}年${Number(month)}月${Number(day)}日`;
}

function formatKm(km: number): string {
  return `${new Intl.NumberFormat("ja-JP").format(km)} km`;
}

export function IntervalCard({ interval }: IntervalCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
        {interval.label}
      </h3>
      {interval.distanceSinceKm === null ? (
        <p className="mt-3 text-2xl font-semibold tracking-tight">未実施</p>
      ) : (
        <>
          <p className="mt-3 text-3xl font-semibold tracking-tight">
            {formatKm(interval.distanceSinceKm)}
          </p>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            最終実施 {formatDate(interval.lastPerformedOn ?? "")}
            {interval.lastOdometerKm === null
              ? ""
              : ` / ${formatKm(interval.lastOdometerKm)}`}
          </p>
        </>
      )}
    </article>
  );
}
