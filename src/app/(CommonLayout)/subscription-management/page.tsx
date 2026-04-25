"use client"

import React from 'react'
import Link from 'next/link';
import { Crown, Pencil, Plus } from 'lucide-react';
import { CustomModal } from '@/components/modals/CustomModal';
import AddSubscription from './AddSubscription';

type TSubscriptionDetails = {
  _id: string,
  title: string,
  description: string,
  price: number,
  benefits: string[],
}

const subscriptions: TSubscriptionDetails[] = [
  {
    _id: "1",
    title: "Premium Bundle",
    description: "Unlock All Cosmetic With One Purchases!",
    price: 200,
    benefits: [
      "Unlock All Cosmetic With One",
    ]
  }
]

const Subscriptions = () => {
  return (
    <div className="p-10 min-h-full">
      {/* Top Action Bar */}
      <div className="flex justify-end items-center mb-10">
        <CustomModal
          className='sm:max-w-[600px]'
          title="Add New Plan"
          trigger={<button
            className="flex items-center gap-2 bg-[#FDD481] hover:bg-[#fcc14d] text-[#7D4D3D] font-bold px-7 py-3 rounded-lg transition-all duration-300 shadow-sm active:scale-95"
          >
            <div className="flex items-center justify-center border-2 border-[#7D4D3D] rounded-full p-0.5">
              <Plus size={14} className="stroke-[4px]" />
            </div>
            Add New Plan
          </button>}
        >
          <AddSubscription />
        </CustomModal>
      </div>

      {/* Subscriptions Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-10">
        {subscriptions.map((sub) => (
          <div
            key={sub._id}
            className="group relative bg-white border-[2.5px] border-[#FDD481] rounded-[32px] p-10 shadow-sm flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
          >
            {/* Edit Now Button */}
            <div className="absolute top-5 right-5">
              <CustomModal
                className='sm:max-w-[600px]'
                title="Add New Plan"
                trigger={<button
                  className="flex items-center gap-2 bg-[#FDD481] hover:bg-[#fcc14d] text-[#7D4D3D] font-bold px-4 py-2 rounded-lg text-sm transition-all duration-300 active:scale-95 shadow-sm"
                >
                  <Pencil size={16} className="stroke-[2.5px]" />
                  Edit Now
                </button>}
              >
                <AddSubscription />
              </CustomModal>
            </div>

            {/* Crown Emoji */}
            <div className="text-6xl mb-6 select-none drop-shadow-sm">
              👑
            </div>

            {/* Content */}
            <h2 className="text-[36px] font-black text-[#7D4D3D] mb-3 leading-tight tracking-tight">
              {sub.title}
            </h2>

            <p className="text-[#A68A7E] font-semibold text-lg mb-6 max-w-[280px] leading-relaxed">
              {sub.description}
            </p>

            <ul className="text-[#A68A7E] font-bold text-base mb-10 flex flex-col items-center gap-3">
              {sub.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#A68A7E] rounded-full opacity-60" />
                  {benefit}
                </li>
              ))}
            </ul>

            {/* Bottom Purchase Button */}
            <Link
              href="#"
              className="w-full flex items-center justify-center gap-3 border-[2.5px] border-[#FDD481] rounded-full py-4 text-[#7D4D3D] font-black text-xl hover:bg-[#FDD481] hover:text-[#7D4D3D] transition-all duration-300 active:scale-[0.98]"
            >
              <Crown size={28} className="text-[#7D4D3D] fill-current opacity-90" />
              Unlock Everything ${sub.price}
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Subscriptions
