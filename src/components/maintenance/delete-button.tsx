import { deleteMaintenanceRecord }
  from "@/app/actions";

type Props = {
  id: string;
};

export function DeleteButton({
  id,
}: Props) {
  const action =
    deleteMaintenanceRecord.bind(
      null,
      id,
    );

  return (
    <form action={action}>
      <button
        type="submit"
        className="
          text-sm
          text-red-600
        "
      >
        削除
      </button>
    </form>
  );
}