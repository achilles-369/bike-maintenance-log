-- CreateEnum
CREATE TYPE "WorkType" AS ENUM ('oil_change', 'oil_filter', 'chain', 'sprocket', 'battery', 'tire', 'brake_pad');

-- CreateTable
CREATE TABLE "Bike" (
    "id" TEXT NOT NULL,
    "modelName" TEXT NOT NULL,
    "deliveredOn" TIMESTAMP(3) NOT NULL,
    "odometerAtDeliveryKm" INTEGER NOT NULL,
    "currentOdometerKm" INTEGER NOT NULL,

    CONSTRAINT "Bike_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MaintenanceRecord" (
    "id" TEXT NOT NULL,
    "bikeId" TEXT NOT NULL,
    "performedOn" TIMESTAMP(3) NOT NULL,
    "odometerKm" INTEGER NOT NULL,
    "workType" "WorkType" NOT NULL,
    "note" TEXT NOT NULL,

    CONSTRAINT "MaintenanceRecord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MaintenanceRecord_bikeId_workType_performedOn_idx" ON "MaintenanceRecord"("bikeId", "workType", "performedOn");

-- AddForeignKey
ALTER TABLE "MaintenanceRecord" ADD CONSTRAINT "MaintenanceRecord_bikeId_fkey" FOREIGN KEY ("bikeId") REFERENCES "Bike"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
