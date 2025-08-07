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
    }
  ]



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