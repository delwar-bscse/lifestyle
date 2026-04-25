"use client"

import React, { useState } from 'react'
import { Camera, Mail, Phone } from 'lucide-react'
import Image from 'next/image'
import ProfileForm from './ProfileForm'
import PasswordForm from './PasswordForm'




const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState<'info' | 'password'>('info');
  

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[#1A1A1A]">Admin Profile</h1>
        <p className="text-gray-500">Manage your account settings and preferences</p>
      </div>

      {/* Profile Card */}
      <div className="bg-[#FDF7F4] rounded-[24px] p-8 flex items-center gap-8 shadow-sm">
        <div className="relative">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white">
            <Image
              src="https://res.cloudinary.com/dbq7y6byo/image/upload/v1775630361/ENG/player2_wpcand.png"
              alt="Profile"
              width={128}
              height={128}
              className="object-cover"
            />
          </div>
          <button className="absolute bottom-1 right-1 bg-[#C6A89A] p-2 rounded-full text-white border-2 border-white hover:bg-[#b59a8c] transition-colors">
            <Camera size={20} />
          </button>
        </div>

        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-[#1A1A1A]">Sarah Anderson</h2>
          <p className="text-gray-600 font-medium pb-2">Administrator</p>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-gray-500">
              <div className="p-1 rounded-md bg-[#6b72801a]">
                <Mail size={14} className="text-gray-600" />
              </div>
              <span className="text-sm">Sarah.Anderson@Company.Com</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500">
              <div className="p-1 rounded-md bg-[#6b72801a]">
                <Phone size={14} className="text-gray-600" />
              </div>
              <span className="text-sm">+1 (555) 123-4567</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4">
        <button
          onClick={() => setActiveTab('info')}
          className={`px-8 py-3 rounded-full font-bold transition-all text-sm ${activeTab === 'info'
            ? 'bg-[#FDD481] text-[#1A1A1A]'
            : 'border-2 border-[#A68A7E] text-[#A68A7E] hover:bg-gray-50'
            }`}
        >
          Personal Information
        </button>
        <button
          onClick={() => setActiveTab('password')}
          className={`px-8 py-3 rounded-full font-bold transition-all text-sm ${activeTab === 'password'
            ? 'bg-[#FDD481] text-[#1A1A1A]'
            : 'border-2 border-[#A68A7E] text-[#A68A7E] hover:bg-gray-50'
            }`}
        >
          Change Password
        </button>
      </div>

      {/* Forms Section */}
      <div className="pt-2">
        {activeTab === 'info' ? (
          <ProfileForm />
        ) : (
          <PasswordForm />
        )}
      </div>
    </div>
  )
}

export default ProfilePage