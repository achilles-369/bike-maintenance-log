"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function createMaintenanceRecord(
  formData: FormData,
) {
  const bike = await prisma.bike.findFirst();

  if (!bike) {
    throw new Error("Bike not found");
  }

  await prisma.maintenanceRecord.create({
    data: {
      bikeId: bike.id,
      performedOn: new Date(
        formData.get("performedOn") as string,
      ),
      odometerKm: Number(
        formData.get("odometerKm"),
      ),
      workType: formData.get("workType") as
        | "oil_change"
        | "oil_filter"
        | "chain"
        | "sprocket"
        | "battery"
        | "tire"
        | "brake_pad",
      note: (formData.get("note") as string) ?? "",
    },
  });

  revalidatePath("/");
}

export async function deleteMaintenanceRecord(
    id: string,
) {
  await prisma.maintenanceRecord.delete({
    where: {
      id,
    },
  });
  
  revalidatePath("/");
}

export async function updateMaintenanceRecord(
    id: string,
    formData: FormData,
  ) {
    await prisma.maintenanceRecord.update({
      where: {
        id,
      },
      data: {
        performedOn: new Date(
          formData.get("performedOn") as string,
        ),
        odometerKm: Number(
          formData.get("odometerKm"),
        ),
        workType: formData.get("workType") as
          | "oil_change"
          | "oil_filter"
          | "chain"
          | "sprocket"
          | "battery"
          | "tire"
          | "brake_pad",
        note: (formData.get("note") as string) ?? "",
      },
    });
  
    revalidatePath("/");
  }