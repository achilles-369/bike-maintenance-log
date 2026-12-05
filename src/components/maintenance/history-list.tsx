import { HistoryItem } from "@/components/maintenance/history-item";
import type { MaintenanceRecord } from "@/types/maintenance-record";
import { MaintenanceForm } from "@/components/maintenance/maintenance-form";

type HistoryListProps = {
  records: MaintenanceRecord[];
};

function compareNewestFirst(
  left: MaintenanceRecord,
  right: MaintenanceRecord,
): number {
  if (left.performedOn !== right.performedOn) {
    return left.performedOn < right.performedOn ? 1 : -1;
  }

  return left.id < right.id ? 1 : -1;
}

export function HistoryList({ records }: HistoryListProps) {
  const sortedRecords = [...records].sort(compareNewestFirst);

  return (
    <section>
      <h2 className="text-lg font-semibold tracking-tight">整備履歴</h2>
      <MaintenanceForm />
      {sortedRecords.length === 0 ? (
        <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
          整備履歴はまだありません。
        </p>
      ) : (
        <ol className="mt-4 rounded-2xl border border-zinc-200 bg-white px-5 dark:border-zinc-800 dark:bg-zinc-950">
          {sortedRecords.map((record) => (
            <HistoryItem key={record.id} record={record} />
          ))}
        </ol>
      )}
    </section>
  );
}
