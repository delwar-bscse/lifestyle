"use client"
import CreateCategory from '@/components/cui/CreateCategory';
import React from 'react'
import AllCategories from './CategoryManagement';

const healthCategory = () => {

  return (
    <div className='w-full max-w-[1200px] mx-auto py-4'>
      <AllCategories />
      <div>
        <CreateCategory />
      </div>
    </div>
  )
}

export default healthCategory