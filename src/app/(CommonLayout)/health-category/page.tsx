/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { userImg } from '@/assets/assets';
import CreateCategory from '@/components/cui/CreateCategory';
import { myFetch } from '@/utils/myFetch';
import Image from 'next/image';
import React from 'react'
import { RiDeleteBin5Line } from "react-icons/ri";
import { toast } from 'sonner';

const categories = [
  { _id: "1", categoryName: "Health", categoryImage: userImg },
  { _id: "2", categoryName: "Medicine", categoryImage: userImg },
]

const healthCategory = () => {

  const handleDelete = (id: string) => async () => {
    try {
      const res = await myFetch(`/industry/${id}`, {
        method: "DELETE",
        tags: ["industry"],
      });

      console.log(res);

      if (res.success) {
        toast.success(res.message);
      }
    } catch (error) {
      console.error("Error deleting industry:", error);
      toast.error("Something went wrong.",);
    }
  };

  return (
    <div className='w-full max-w-[1200px] mx-auto py-4'>
      <div>
        <CreateCategory />
      </div>
      <div className='grid grid-cols-6 gap-4 py-4 '>
        {categories?.map((category: any) => (
          <div key={category?._id} className='relative bg-white rounded-2xl my-2 flex items-center gap-2 customShadow p-4'>
            <div className='flex-1 flex flex-col items-center '>
              <div className='w-12 h-12 rounded-full overflow-hidden'>
                <Image src={category?.categoryImage} width={100} height={100} alt={category?.name || "health-category"} />
              </div>
              <p className='text-gray-800'>{category?.categoryName}</p>
            </div>
            <span onClick={handleDelete(category?._id)} className='absolute top-2 right-2 text-red-500 hover:text-red-700 cursor-pointer'>
              <RiDeleteBin5Line className='text-2xl' />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default healthCategory