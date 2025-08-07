import React from 'react'
import GeneralState from '@/components/cui/GeneralStates'
import RevenueGraph from '@/components/cui/RevenueGraph'
import UsersChart from '@/components/cui/UsersChart'
import SubscriptionPie from '@/components/cui/SubscriptionPie'

const Home = () => {
  return (
    <div className='px-8 py-8 space-y-8'>
      <GeneralState />
      <RevenueGraph />
      <div className='flex gap-8'>
        <div className='basis-[65%]'>
          <UsersChart />
        </div>
        <div className='basis-[35%]'>
          <SubscriptionPie />
        </div>
      </div>
    </div>
  )
}

export default Home