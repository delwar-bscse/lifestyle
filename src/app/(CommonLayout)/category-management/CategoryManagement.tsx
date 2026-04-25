"use client";
import React from 'react';
import { PlusCircle } from 'lucide-react';
import { exercise, cooking, heart, mental, mop, study, retreat, creativity } from '@/assets/assets';
import Image, { StaticImageData } from 'next/image';
import { CustomModal } from '@/components/modals/CustomModal';
import CreateCategory from '@/components/cui/CreateCategory';

interface Category {
  id: string;
  name: string;
  icon: StaticImageData; // URL or path to the image
}

const categories: Category[] = [
  { id: '1', name: 'Exercise', icon: exercise },
  { id: '2', name: 'Cleaning', icon: mop }, // Using same icon as placeholder
  { id: '3', name: 'Cooking', icon: cooking },
  { id: '4', name: 'Self Care', icon: heart },
  { id: '5', name: 'Rest / Fun', icon: retreat },
  { id: '6', name: 'Creative', icon: creativity },
  { id: '7', name: 'Mental Wellness', icon: mental },
  { id: '8', name: 'Learning', icon: study },
];

const CategoryCard = ({ category }: { category: Category }) => (
  <div className="flex flex-col items-center space-y-3 min-w-[100px]">
    <div className="w-16 h-16 flex items-center justify-center">
      <Image
        src={category.icon}
        alt={category.name}
        className="w-full h-full object-contain"
      />
    </div>
    <span className="text-[#A67C6D] font-semibold text-sm text-center">
      {category.name}
    </span>

    <CustomModal
      title="Edit Category"
      trigger={<button className="bg-[#F7D081] hover:bg-[#f5c55d] text-[#4A3728] text-xs font-bold py-1.5 px-4 rounded-sm transition-colors">
        Edit Now
      </button>}
    >
      <CreateCategory />
    </CustomModal>
  </div>
);

const AllCategories = () => {
  return (
    <div className="w-full p-6 bg-[#F5F5F5] min-h-screen">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-bold text-gray-800">All Category</h2>

        <CustomModal
          title="Add New Category"
          trigger={<button className="flex items-center gap-2 bg-[#F7D081] hover:bg-[#f5c55d] text-[#4A3728] font-bold py-3 px-6 rounded-sm transition-colors shadow-sm">
            <PlusCircle size={20} />
            Add New Category
          </button>}
        >
          <CreateCategory />
        </CustomModal>
      </div>

      {/* Categories White Container */}
      <div className="bg-white rounded-xl p-10 shadow-sm">
        <div className="flex flex-wrap items-start gap-8">
          {categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllCategories;