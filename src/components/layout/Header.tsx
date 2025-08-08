import React from 'react'
import Image from 'next/image'
import { userImg } from '@/assets/assets';
import Link from 'next/link';

const Header = () => {

  return (
    <div className='h-full flex items-center justify-end gap-2 px-16'>
      <Link href={'/profile'} className='h-full flex gap-3 items-center group'>
        <div className='w-13 h-13 bg-gray-200 flex items-center justify-center rounded-full overflow-hidden'>
          <Image src={userImg} width={100} height={100} alt="profileImage" className='' />
        </div>
        <p className='flex flex-col'>
          <span className='font-semibold text-lg text-gray-800 group-hover:text-gray-500 transition-colors duration-300'>M D Hossain</span>
          <span className='font-semibold text-sm text-gray-700 group-hover:text-gray-400 transition-colors duration-300'>Admin</span>
        </p>
      </Link>
    </div>
  )
}

export default Header