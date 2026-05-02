"use client"


import { deleteCookie } from 'cookies-next/client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'
import { toast } from 'sonner'
import { sidebarData, TMenuItem } from '@/constants/sidebarData'
import { logo } from '@/assets/assets'
import { MdLogout } from "react-icons/md";

const Sidebar = () => {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (url: string) => {
    if (url === "/") return pathname === "/";
    return pathname === url || pathname.startsWith(`${url}/`);
  };


  const handleLogout = () => {
    toast.loading("Logging out...", {
      id: "logout",
    });

    deleteCookie('accessToken');
    toast.success('Logged out successfully', { id: 'logout' });
    router.push('/login');
  }

  return (
    <div className='px-4'>
      <div className='w-full flex items-center justify-center pt-5 cursor-pointer'>
        {logo && <Image src={logo} width={1200} height={800} alt="Evio Logo" className='w-auto h-[80px]' />}
      </div>
      <div className='flex flex-col gap-3 py-8'>
        {sidebarData?.map((item: TMenuItem) => {
          const isItemActive = isActive(item?.label);
          return (
            <Link
              href={item?.label}
              key={item.id}
              className={`flex gap-2 items-center py-2 px-4 transition-colors duration-300 cursor-pointer rounded-md ${isItemActive ? 'bg-[#FCD074] text-[#815146]' : 'bg-white text-[#815146]'}`}
            >
              <span className='font-semibold text-2xl'>{item.icon}</span>
              <span className='text-lg'>{item.title}</span>
            </Link>
          );
        })}
        <button
          onClick={handleLogout}
          className='flex gap-2 items-center py-2 px-4 text-red-500 transition-colors duration-300 rounded-md cursor-pointer hover:text-red-700'
        >
          <span className='font-bold text-2xl'>
            <MdLogout />
          </span>
          <span className='font-semibold text-lg'>Log Out</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar;
