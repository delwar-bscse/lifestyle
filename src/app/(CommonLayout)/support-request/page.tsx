"use client"


import CustomTable from '@/components/table/CustomTable'
import { TSupport } from '@/types/columnTypes';
import CustomPagination from '@/components/cui/CustomPagination';
import { supportColumns } from '@/tableColumns/supportColumns';
import { CustomSearchBar } from '@/components/cui/CustomSearchBar';
import CustomSelectOption from '@/components/cui/CustomSelectOption';
import { selectOptionsSupport } from '@/types/optionTypes';




const UserList = () => {


  const allUsers: TSupport[] = [
    {
      id: "01",
      name: "Md Shakir Ahmed",
      image: "https://i.pravatar.cc/150?u=shakir1",
      email: "Shakir.Uxui@Gmail.Com",
      date: "01.02.2026",
      status: "Pending",
    },
    {
      id: "02",
      name: "Jane Cooper",
      image: "https://i.pravatar.cc/150?u=jane",
      email: "j.cooper@example.com",
      date: "02.02.2026",
      status: "Solved",
    },
    {
      id: "03",
      name: "Cameron Williamson",
      image: "https://i.pravatar.cc/150?u=cameron",
      email: "cameron.w@webmail.com",
      date: "03.02.2026",
      status: "Pending",
    },
    {
      id: "04",
      name: "Brooklynn Simmons",
      image: "https://i.pravatar.cc/150?u=brook",
      email: "b.simmons@tech.io",
      date: "04.02.2026",
      status: "Pending",
    },
    {
      id: "05",
      name: "Leslie Alexander",
      image: "https://i.pravatar.cc/150?u=leslie",
      email: "leslie.alex@service.com",
      date: "05.02.2026",
      status: "Pending",
    },
    {
      id: "06",
      name: "Guy Hawkins",
      image: "https://i.pravatar.cc/150?u=guy",
      email: "guy.h@outlook.com",
      date: "06.02.2026",
      status: "Pending",
    },
    {
      id: "07",
      name: "Robert Fox",
      image: "https://i.pravatar.cc/150?u=robert",
      email: "robert.fox@design.com",
      date: "07.02.2026",
      status: "Pending",
    },
    {
      id: "08",
      name: "Esther Howard",
      image: "https://i.pravatar.cc/150?u=esther",
      email: "e.howard@company.net",
      date: "08.02.2026",
      status: "Pending",
    },
    {
      id: "09",
      name: "Jenny Wilson",
      image: "https://i.pravatar.cc/150?u=jenny",
      email: "jenny.w@gmail.com",
      date: "09.02.2026",
      status: "Pending",
    }
  ];



  return (
    <div className="px-8">
      <div className="flex items-center justify-between gap-2 pt-4">
        <div className="w-full max-w-[600px] bg-white rounded-full">
          <CustomSearchBar />
        </div>
        <div className='w-30'>
          <CustomSelectOption selectOptions={selectOptionsSupport} placeHolderValue="Select" queryKey="supportStatus" />
        </div>
      </div>
      <div className="pt-4">
        <CustomTable<TSupport> columns={supportColumns} data={allUsers} />
      </div>
      <CustomPagination TOTAL_PAGES={10} qryName="userPage" />
    </div>
  )
}

export default UserList