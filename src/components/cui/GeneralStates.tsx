"use client"

import React from "react";
import { FiUsers } from "react-icons/fi";
import { FiDollarSign } from "react-icons/fi";
import { FiShoppingCart } from "react-icons/fi";

interface TData {
  totalUser: number;
  totalRevenue: number;
  totalCategory: number;
}


const GeneralState = () => {

  const overviewDatas: TData = {
    totalUser: 1130,
    totalRevenue: 56,
    totalCategory: 984,
  };


  return (
    <div className="grid md:grid-cols-3 gap-6">
      <SubComponent title="Total User" des={overviewDatas?.totalUser} icon={FiUsers} className="text-[#815146]" />
      <SubComponent title="Total Revenue" des={overviewDatas?.totalRevenue} icon={FiDollarSign} className="text-[#00A63E]" />
      <SubComponent title="Total Category" des={overviewDatas?.totalCategory} icon={FiShoppingCart} className="text-[#815146]" />
    </div>
  );
};

const SubComponent = ({ title, des, icon, className }: { title: string; des: string | number; icon: React.ElementType, className?: string }) => {
  return (
    <div className="relative bg-white py-8 ps-6 cursor-pointer h-44 overflow-hidden">
      <div className="flex items-center justify-center gap-2">
        {icon && React.createElement(icon, { className: `${className}`, size: 20 })}
        <h2 className="text-center text-xl text-gray-500">{title}</h2>
      </div>
      <h3 className="text-center text-4xl font-bold text-gray-700 pt-2">
        {des}
      </h3>
      <div className="absolute -bottom-10 left-0  w-full h-20 rounded-full bg-[#FEF8F3]" />
    </div>
  )
}

export default GeneralState;
