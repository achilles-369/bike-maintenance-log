import { dashboardMetrics } from "@/data/dashboard-metrics";
import { workTypeLabels } from "@/data/work-types";
import type { DashboardView } from "@/types/dashboard";
import { calculateTotalDistanceKm } from "@/utils/distance";
import { buildIntervalStatus } from "@/utils/maintenance-interval";
import { prisma } from "@/lib/prisma";

export async function getDashboard(bikeId: string): Promise<DashboardView> {
  const bike = await prisma.bike.findFirst();

  if (bike === undefined || bike === null) {
    throw new Error(`車両が見つかりません: ${bikeId}`);
  }

  const historyDb = await prisma.maintenanceRecord.findMany({
    where: {
      bikeId: bike.id,
    },
  });

  const history = historyDb.map((record) => ({
    ...record,
    performedOn: record.performedOn.toISOString().split("T")[0],
  }));

  console.log("history:", history);

  return {
    bike: {
      id: bike.id,
      modelName: bike.modelName,
      deliveredOn: bike.deliveredOn.toISOString(),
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
