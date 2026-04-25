import { ColumnDef } from "@tanstack/react-table"
import { TUser } from "@/types/columnTypes";
import { toast } from "sonner";
import { HiOutlineLockClosed } from "react-icons/hi2";

const handleDelete = (id: string) => {
  console.log("delete", id);
  toast.success("User deleted successfully");
};

export const usersColumns: ColumnDef<TUser>[] = [
  {
    accessorKey: "id",
    header: () => <div className="text-center">No.</div>,
    cell: ({ row }) => (
      <div className="capitalize text-center">{row.getValue("id")}</div>
    ),
  },
  {
    accessorKey: "name",
    header: () => <div className="text-center">Name</div>,
    cell: ({ row }) => (
      <div className="text-center">{row.getValue("name")}</div>
    ),
  },
  {
    accessorKey: "email",
    header: () => <div className="text-center">Email</div>,
    cell: ({ row }) => (
      <div className="text-center">{row.getValue("email")}</div>
    ),
  },
  {
    accessorKey: "status",
    header: () => <div className="text-center">Status</div>,
    cell: ({ row }) => (
      <div className={`capitalize text-center text-semibold text-white hover:text-gray-100 transition-colors duration-300 py-2 cursor-pointer ${row.getValue("status") === "Active" ? "bg-green-500" : "bg-red-500"}`}>{row.getValue("status")}</div>
    ),
  },
  {
    id: "action",
    header: () => <div className="text-center">Action</div>,
    cell: ({ row }) => (
      <div className="flex items-center justify-center gap-2">
        <button onClick={() => handleDelete(row.getValue("id"))} className="flex items-center justify-center h-9 w-9  transition-colors duration-300 cursor-pointer">
          <HiOutlineLockClosed className="text-2xl font-bold text-red-500 transition-colors duration-300" />
        </button>
      </div>
    ),
  }
]