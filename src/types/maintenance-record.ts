import type { WorkType } from "@/types/work-type";

export type MaintenanceRecord = {
  id: string;
  bikeId: string;
  performedOn: string;
  odometerKm: number;
  workType: WorkType;
  note: string;
};
