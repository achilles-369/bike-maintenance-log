import { workTypeLabels } from "@/data/work-types";
import type { MaintenanceRecord } from "@/types/maintenance-record";
import { DeleteButton } from "@/components/maintenance/delete-button";

type HistoryItemProps = {
  record: MaintenanceRecord;
};

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${year}年${Number(month)}月${Number(day)}日`;
}

function formatKm(km: number): string {
  return `${new Intl.NumberFormat("ja-JP").format(km)} km`;
}

export function HistoryItem({ record }: HistoryItemProps) {
  return (
    <li className="grid gap-1 border-b border-zinc-200 py-4 last:border-b-0 dark:border-zinc-800 sm:grid-cols-[9rem_1fr]">
      <div>
        <p className="font-medium">{formatDate(record.performedOn)}</p>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          {formatKm(record.odometerKm)}
        </p>
      </div>
      <div>
        <p className="font-medium">{workTypeLabels[record.workType]}</p>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {record.note}
        </p>
      </div>
      <DeleteButton
        id={record.id}
      />
    </li>
  );
}
