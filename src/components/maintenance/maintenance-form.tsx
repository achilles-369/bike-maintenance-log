import { createMaintenanceRecord }
  from "@/app/actions";

export function MaintenanceForm() {
  return (
    <form
      action={createMaintenanceRecord}
      className="mt-6 flex flex-col gap-3"
    >
      <input
        name="performedOn"
        type="date"
        required
      />

      <input
        name="odometerKm"
        type="number"
        placeholder="走行距離"
        required
      />

      <select
        name="workType"
        required
      >
        <option value="oil_change">
          オイル交換
        </option>

        <option value="chain">
          チェーン
        </option>

        <option value="sprocket">
          スプロケット
        </option>

        <option value="battery">
          バッテリー
        </option>
      </select>

      <textarea
        name="note"
        placeholder="メモ"
      />

      <button
        type="submit"
        className="rounded bg-blue-600 px-4 py-2 text-white"
      >
        登録
      </button>
    </form>
  );
}