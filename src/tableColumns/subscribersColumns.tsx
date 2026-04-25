import { ColumnDef } from "@tanstack/react-table"
import { TSubscription } from "@/types/columnTypes";


export const subscribersColumns: ColumnDef<TSubscription>[] = [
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
    accessorKey: "activeDate",
    header: () => <div className="text-center">Active Date</div>,
    cell: ({ row }) => (
      <div className="text-center">{row.getValue("activeDate")}</div>
    ),
  },
  {
    accessorKey: "expireDate",
    header: () => <div className="text-center">Expire Date</div>,
    cell: ({ row }) => (
      <div className="text-center">{row.getValue("expireDate")}</div>
    ),
  },
  {
    accessorKey: "status",
    header: () => <div className="text-center">Status</div>,
    cell: ({ row }) => (
      <div className={`capitalize text-center text-semibold text-white hover:text-gray-100 transition-colors duration-300 py-2 cursor-pointer ${row.getValue("status") === "Active" ? "bg-green-500" : "bg-red-500"}`}>{row.getValue("status")}</div>
    ),
  }
]