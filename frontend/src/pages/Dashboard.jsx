import React, { useState } from 'react'
import TotalCheckIn from '../components/TotalCheckIn' 
import TodayCheckIn from '../components/TodayCheckIn'

const Dashboard = () => {
  
  const [activeTab, setActiveTab] = useState('total');

  return (
    <div className="p-4">
      <div className='gap-4 mt-10 flex flex-row items-center justify-left'>
       
        <button 
          onClick={() => setActiveTab('total')}
          className={`text-white rounded-xl py-2 px-4 ${activeTab === 'total' ? 'bg-green-600' : 'bg-gray-600'} hover:bg-green-600`}
        >
          Total Enrolled
        </button>
        
        <button 
          onClick={() => setActiveTab('today')}
          className={`text-white rounded-xl py-2 px-4 ${activeTab === 'today' ? 'bg-green-600' : 'bg-gray-600'} hover:bg-green-600`}
        >
          Today Attendances
        </button>
      </div>

      <hr className="my-6 border-gray-300" />

      <div className="mt-5 bg-white shadow-md p-6 rounded-lg">
        {activeTab === 'total' ? <TotalCheckIn /> : <TodayCheckIn />}
      </div>
    </div>
  )
}

export default Dashboard