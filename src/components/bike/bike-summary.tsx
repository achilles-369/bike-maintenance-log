import type { BikeSummary as BikeSummaryData } from "@/types/dashboard";

type BikeSummaryProps = {
  bike: BikeSummaryData;
};

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${year}年${Number(month)}月${Number(day)}日`;
}

function formatKm(km: number): string {
  return `${new Intl.NumberFormat("ja-JP").format(km)} km`;
}

export function BikeSummary({ bike }: BikeSummaryProps) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
        車両
      </p>
      <h2 className="mt-1 text-2xl font-semibold tracking-tight">
        {bike.modelName}
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        納車日 {formatDate(bike.deliveredOn)}
      </p>
      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-sm text-zinc-500 dark:text-zinc-400">
            納車時走行距離
          </dt>
          <dd className="mt-1 text-lg font-medium">
            {formatKm(bike.odometerAtDeliveryKm)}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-zinc-500 dark:text-zinc-400">
            現在走行距離
          </dt>
          <dd className="mt-1 text-lg font-medium">
            {formatKm(bike.currentOdometerKm)}
          </dd>
        </div>
        <div>
          <dt className="text-sm text-zinc-500 dark:text-zinc-400">
            総走行距離
          </dt>
          <dd className="mt-1 text-lg font-medium">
            {formatKm(bike.totalDistanceKm)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
