export function calculateTotalDistanceKm(
  currentOdometerKm: number,
  odometerAtDeliveryKm: number,
): number {
  return currentOdometerKm - odometerAtDeliveryKm;
}
