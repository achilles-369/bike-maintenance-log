import { bikes } from "@/data/bikes";
import { dashboardMetrics } from "@/data/dashboard-metrics";
import { maintenanceRecords } from "@/data/maintenance-records";
import { workTypeLabels } from "@/data/work-types";
import type { DashboardView } from "@/types/dashboard";
import { calculateTotalDistanceKm } from "@/utils/distance";
import { buildIntervalStatus } from "@/utils/maintenance-interval";

export async function getDashboard(bikeId: string): Promise<DashboardView> {
  const bike = bikes.find((candidate) => candidate.id === bikeId);

  if (bike === undefined) {
    throw new Error(`車両が見つかりません: ${bikeId}`);
  }

  const history = maintenanceRecords.filter(
    (record) => record.bikeId === bike.id,
  );

  return {
    bike: {
      id: bike.id,
      modelName: bike.modelName,
      deliveredOn: bike.deliveredOn,
      odometerAtDeliveryKm: bike.odometerAtDeliveryKm,
      currentOdometerKm: bike.currentOdometerKm,
      totalDistanceKm: calculateTotalDistanceKm(
        bike.currentOdometerKm,
        bike.odometerAtDeliveryKm,
      ),
    },
    intervals: dashboardMetrics.map((workType) =>
      buildIntervalStatus(
        history,
        workType,
        workTypeLabels[workType],
        bike.currentOdometerKm,
      ),
    ),
    history,
  };
}
