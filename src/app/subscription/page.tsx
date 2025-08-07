"use client"

import Link from 'next/link';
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

const Subscriptions = () => {

  return (
    <div className='px-8 py-8 space-y-8'>
      <div className='flex items-center justify-between pb-8'>
        <button onClick={() => window.history.back()} className='flex items-center gap-2 cursor-pointer group'>
          <span className='w-9 h-9 rounded-full bg-white group-hover:bg-gray-50 flex items-center justify-center transition-colors duration-300'>
            <MdArrowBackIosNew />
          </span>
          <span className='text-2xl font-semibold text-gray-700 group-hover:text-gray-500 transition-colors duration-300'>User Subscription Details</span>
        </button>
        <Link href={`/subscription/subscription`} className='text-center bg-clr hover:bg-clr/90 text-white font-semibold px-4 py-2 transitionClr'>
          Create Subscription
        </Link>
      </div>
      <div className='bg-clr text-white p-8 inline-block space-y-3'>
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
        <Link href={`/subscription/subscription/?id=${singleSubscription._id}`} className='block text-center bg-white hover:bg-gray-100 text-clr hover:text-green-500 font-semibold w-full px-4 py-1.5 transitionClr'>Edit Now</Link>
      </div>
    </div>
  )
}

export default Subscriptions