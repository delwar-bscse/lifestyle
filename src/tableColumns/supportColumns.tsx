import { ColumnDef } from "@tanstack/react-table"
import { TSupport } from "@/types/columnTypes";
import { PiEyeBold } from "react-icons/pi";
import { RiDeleteBin2Line } from "react-icons/ri";
import { toast } from "sonner";
import { CustomModal } from "@/components/modals/CustomModal";
import SupportReply from "@/app/(CommonLayout)/support-request/SupportReply";

const handleDelete = (id: string) => {
  console.log("delete", id);
  toast.success("User deleted successfully");
};


export const supportColumns: ColumnDef<TSupport>[] = [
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
    accessorKey: "date",
    header: () => <div className="text-center">Date</div>,
    cell: ({ row }) => (
      <div className="text-center">{row.getValue("date")}</div>
    ),
  },
  {
    accessorKey: "status",
    header: () => <div className="text-center">Status</div>,
    cell: ({ row }) => (
      <div className={`capitalize text-center text-semibold text-white hover:text-gray-100 transition-colors duration-300 py-2 cursor-pointer ${row.getValue("status") === "Solved" ? "bg-green-500" : "bg-yellow-500"}`}>{row.getValue("status")}</div>
    ),
  },
  {
    id: "action",
    header: () => <div className="text-center">Action</div>,
    cell: ({ row }) => (
      <div className="flex items-center justify-center gap-2">

        <CustomModal
        className="sm:max-w-[700px]"
          title="Support Reply"
          trigger={<button className="flex items-center justify-center h-9 w-9 bg-gray-500 hover:bg-gray-600 transition-colors duration-300  cursor-pointer rounded-sm">
            <PiEyeBold className="text-2xl font-bold text-white transition-colors duration-300" />
          </button>}
        >
          <SupportReply />
        </CustomModal>
        <button onClick={() => handleDelete(row.getValue("id"))} className="flex items-center justify-center h-9 w-9 bg-red-500 hover:bg-red-600 transition-colors duration-300 cursor-pointer rounded-sm">
          <RiDeleteBin2Line className="text-2xl font-bold text-white transition-colors duration-300" />
        </button>
      </div>
    ),
  }
]