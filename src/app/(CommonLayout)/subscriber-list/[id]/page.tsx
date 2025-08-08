"use client"

import React from 'react'
import { MdArrowBackIosNew } from "react-icons/md";

type TSubscriptionDetails = {
  _id: string,
  title: string,
  type: string,
  price: number,
  benefits: string[],

}

const singleSubscription: TSubscriptionDetails = {
  _id: "1",
  title: "Monthly Subscription",
  type: "Month",
  price: 9.99,
  benefits: [
    "All features in the Free Plan",
    "Unlimited messaging with doctors for consultation",
    "Access to your medical history and records",
    "Emergency Contact Management",
    "View Prescriptions and Treatment Plans",
    "Health Condition Tracker",
    "Access to limited articles & health tips"
  ]
}

const SubscriptionDetails = () => {

  return (
    <div className='px-8 py-8 space-y-8'>
      <button onClick={() => window.history.back()} className='flex items-center gap-2 cursor-pointer group'>
        <span className='w-9 h-9 rounded-full bg-white group-hover:bg-gray-50 flex items-center justify-center transition-colors duration-300'>
          <MdArrowBackIosNew />
        </span>
        <span className='text-2xl font-semibold text-gray-700 group-hover:text-gray-500 transition-colors duration-300'>User Subscription Details</span>
      </button>
      <div className='bg-clr text-white p-8 inline-block'>
        <div className='flex flex-col items-center'>
          <p className='text-xl font-semibold'>{singleSubscription.title}</p>
          <p className='text-3xl font-bold'>${singleSubscription.price}/{singleSubscription.type}</p>
        </div>
        <div>
          <p className='text-xl font-semibold mt-4'>Benefits :</p>
          <ul className='list-disc list-inside ps-4 space-y-2 py-2'>
            {singleSubscription.benefits.map((benefit, index) => (
              <li key={index}>{benefit}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionDetails