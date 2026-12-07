import { BikeSummary } from "@/components/bike/bike-summary";
import { IntervalList } from "@/components/dashboard/interval-list";
import { HistoryList } from "@/components/maintenance/history-list";
import { getDashboard } from "@/data/get-dashboard";
import { redis } from "@/lib/redis";

export const instant = false;

export default async function Home() {
  await redis.incr("page_views");
  const pageViews = await redis.get<number>("page_views");
  const dashboard = await getDashboard("bike-zx10r");

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-10">
      <header>
        <p>
          総アクセス数: {pageViews}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">
          バイクメンテナンス
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          車両の走行距離と、交換後に走った距離を確認します。
        </p>
      </header>
      <BikeSummary bike={dashboard.bike} />
      <IntervalList intervals={dashboard.intervals} />
      <HistoryList records={dashboard.history} />
    </main>
  );
}
