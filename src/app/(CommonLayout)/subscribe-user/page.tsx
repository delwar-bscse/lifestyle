"use client"


import CustomTable from '@/components/table/CustomTable'
import { TSubscription } from '@/types/columnTypes';
import CustomPagination from '@/components/cui/CustomPagination';
import { subscribersColumns } from '@/tableColumns/subscribersColumns';
import { CustomSearchBar } from '@/components/cui/CustomSearchBar';
import CustomSelectOption from '@/components/cui/CustomSelectOption';
import { selectOptionsSubscription } from '@/types/optionTypes';




const UserList = () => {

  const allUsers: TSubscription[] = [
    {
      id: "01",
      name: "Md Shakir Ahmed",
      image: "https://i.pravatar.cc/150?u=01",
      email: "Shakir.Uxui@Gmail.Com",
      activeDate: "01.02.2026",
      expireDate: "02.02.2026",
      status: "Active",
    },
    {
      id: "02",
      name: "John Smith",
      image: "https://i.pravatar.cc/150?u=02",
      email: "john.smith@example.com",
      activeDate: "12.01.2026",
      expireDate: "12.02.2026",
      status: "Active",
    },
    {
      id: "03",
      name: "Sarah Jenkins",
      image: "https://i.pravatar.cc/150?u=03",
      email: "s.jenkins@webmail.com",
      activeDate: "15.01.2026",
      expireDate: "15.02.2026",
      status: "Inactive",
    },
    {
      id: "04",
      name: "Arjun Rao",
      image: "https://i.pravatar.cc/150?u=04",
      email: "arjun.rao@techcorp.com",
      activeDate: "20.01.2026",
      expireDate: "20.03.2026",
      status: "Active",
    },
    {
      id: "05",
      name: "Elena Rodriguez",
      image: "https://i.pravatar.cc/150?u=05",
      email: "elena.rod@design.io",
      activeDate: "05.02.2026",
      expireDate: "05.03.2026",
      status: "Active",
    },
    {
      id: "06",
      name: "Chen Wei",
      image: "https://i.pravatar.cc/150?u=06",
      email: "c.wei@global.net",
      activeDate: "10.02.2026",
      expireDate: "10.05.2026",
      status: "Inactive",
    },
    {
      id: "07",
      name: "Amara Okoro",
      image: "https://i.pravatar.cc/150?u=07",
      email: "amara.ok@service.com",
      activeDate: "18.02.2026",
      expireDate: "18.02.2027",
      status: "Active",
    },
    {
      id: "08",
      name: "Liam O'Connor",
      image: "https://i.pravatar.cc/150?u=08",
      email: "liam.oc@outlook.com",
      activeDate: "22.02.2026",
      expireDate: "22.08.2026",
      status: "Active",
    },
    {
      id: "09",
      name: "Yuki Tanaka",
      image: "https://i.pravatar.cc/150?u=09",
      email: "y.tanaka@japan.jp",
      activeDate: "01.03.2026",
      expireDate: "01.04.2026",
      status: "Active",
    },
    {
      id: "10",
      name: "Sofia Rossi",
      image: "https://i.pravatar.cc/150?u=10",
      email: "s.rossi@italia.it",
      activeDate: "05.03.2026",
      expireDate: "05.03.2027",
      status: "Inactive",
    }
  ];



  return (
    <div className="px-8">
      <div className="flex items-center justify-between gap-2 pt-4">
        <div className="w-full max-w-[600px] bg-white rounded-full">
          <CustomSearchBar />
        </div>
        <div className='w-30'>
          <CustomSelectOption selectOptions={selectOptionsSubscription} placeHolderValue="Select" queryKey="subscriberDuration" />
        </div>
      </div>
      <div className="pt-4">
        <CustomTable<TSubscription> columns={subscribersColumns} data={allUsers} />
      </div>
      <CustomPagination TOTAL_PAGES={10} qryName="userPage" />
    </div>
  )
}

export default UserList