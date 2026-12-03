import type { IntervalStatus } from "@/types/dashboard";
import type { MaintenanceRecord } from "@/types/maintenance-record";
import type { WorkType } from "@/types/work-type";

export function findLatestRecord(
  records: readonly MaintenanceRecord[],
  workType: WorkType,
): MaintenanceRecord | null {
  let latest: MaintenanceRecord | null = null;

  for (const record of records) {
    if (record.workType !== workType) {
      continue;
    }

    if (
      latest === null ||
      record.performedOn > latest.performedOn ||
      (record.performedOn === latest.performedOn &&
        record.odometerKm > latest.odometerKm)
    ) {
      latest = record;
    }
  }

  return latest;
}

export function calculateDistanceSinceKm(
  currentOdometerKm: number,
  lastOdometerKm: number,
): number {
  return currentOdometerKm - lastOdometerKm;
}

export function buildIntervalStatus(
  records: readonly MaintenanceRecord[],
  workType: WorkType,
  label: string,
  currentOdometerKm: number,
): IntervalStatus {
  const latest = findLatestRecord(records, workType);

  if (latest === null) {
    return {
      workType,
      label,
      distanceSinceKm: null,
      lastPerformedOn: null,
      lastOdometerKm: null,
    };
  }

  return {
    workType,
    label,
    distanceSinceKm: calculateDistanceSinceKm(
      currentOdometerKm,
      latest.odometerKm,
    ),
    lastPerformedOn: latest.performedOn,
    lastOdometerKm: latest.odometerKm,
  };
}
