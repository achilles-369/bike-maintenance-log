import type { Bike } from "@/types/bike";
import type { MaintenanceRecord } from "@/types/maintenance-record";
import type { WorkType } from "@/types/work-type";

export type BikeSummary = Pick<
  Bike,
  | "id"
  | "modelName"
  | "deliveredOn"
  | "odometerAtDeliveryKm"
  | "currentOdometerKm"
> & {
  totalDistanceKm: number;
};

export type IntervalStatus = {
  workType: WorkType;
  label: string;
  distanceSinceKm: number | null;
  lastPerformedOn: string | null;
  lastOdometerKm: number | null;
};

export type DashboardView = {
  bike: BikeSummary;
  intervals: IntervalStatus[];
  history: MaintenanceRecord[];
};
