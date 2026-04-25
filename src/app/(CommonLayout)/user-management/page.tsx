"use client"


import CustomTable from '@/components/table/CustomTable'
import { TUser } from '@/types/columnTypes';
import { usersColumns } from '@/tableColumns/usersColumns';
import CustomPagination from '@/components/cui/CustomPagination';




const UserList = () => {

const allUsers: TUser[] = [
  {
    id: "1",
    name: "John Doe",
    number: "1234567890",
    email: "iDk5U@example.com",
    location: "United States",
    status: "Active",
  },
  {
    id: "2",
    name: "Jane Smith",
    number: "2345678901",
    email: "jane.smith@example.com",
    location: "United Kingdom",
    status: "Inactive",
  },
  {
    id: "3",
    name: "Carlos Garcia",
    number: "3456789012",
    email: "c.garcia@example.com",
    location: "Spain",
    status: "Active",
  },
  {
    id: "4",
    name: "Yuki Tanaka",
    number: "4567890123",
    email: "yuki.t@example.com",
    location: "Japan",
    status: "Active",
  },
  {
    id: "5",
    name: "Amara Okafor",
    number: "5678901234",
    email: "amara.o@example.com",
    location: "Nigeria",
    status: "Inactive",
  },
  {
    id: "6",
    name: "Liam Wilson",
    number: "6789012345",
    email: "liam.w@example.com",
    location: "Canada",
    status: "Active",
  },
  {
    id: "7",
    name: "Sofia Rossi",
    number: "7890123456",
    email: "s.rossi@example.com",
    location: "Italy",
    status: "Inactive",
  },
  {
    id: "8",
    name: "Ahmed Hassan",
    number: "8901234567",
    email: "ahmed.h@example.com",
    location: "Egypt",
    status: "Active",
  },
  {
    id: "9",
    name: "Elena Petrov",
    number: "9012345678",
    email: "e.petrov@example.com",
    location: "Germany",
    status: "Active",
  },
  {
    id: "10",
    name: "Priya Sharma",
    number: "0123456789",
    email: "priya.s@example.com",
    location: "India",
    status: "Inactive",
  },
];



  return (
    <div className="px-8">
      <div className="flex items-center gap-2">
        <div className="w-full max-w-[600px]">
          {/* <CustomSearchBar /> */}
        </div>
      </div>
      <div className="pt-4">
        <CustomTable<TUser> columns={usersColumns} data={allUsers} />
      </div>
      <CustomPagination TOTAL_PAGES={10} qryName="userPage"/>
    </div>
  )
}

export default UserList