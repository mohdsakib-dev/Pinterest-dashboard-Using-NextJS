import React from 'react'
import Pinterest from '../../public/Icons/Pinterest.jpeg'
import { Bell, Compass, Home, MessageCircleMore, Plus, Settings } from 'lucide-react'
import Image from 'next/image'

const SideHeader = () => {
  return (
    <div className="fixed left-0 top-0 h-screen w-20 border-r bg-white flex flex-col items-center justify-between py-6">

      {/* Top */}
      <div className="flex flex-col items-center gap-8">

        {/* Logo */}
        <div className="w-12 h-12 rounded-full flex items-center justify-center">
          <Image
            src={Pinterest}
            alt="Pinterest"
            width={35}
            height={30}
            className="rounded-full"
          />
        </div>

        {/* Icons */}
        <div className="flex flex-col gap-8">

          <button className="p-3 rounded-2xl hover:bg-gray-200">
            <Home className="w-7 h-7 text-black" />
          </button>

          <button className="p-3 rounded-2xl hover:bg-gray-200">
            <Compass className="w-7 h-7 text-black" />
          </button>

          <button className="p-3 rounded-2xl hover:bg-gray-200">
            <Bell className="w-7 h-7 text-black" />
          </button>

          <button className="p-3 rounded-2xl hover:bg-gray-200">
            <MessageCircleMore className="w-7 h-7 text-black" />
          </button>

          <button className="p-3 rounded-2xl hover:bg-gray-200">
            <Plus className="w-7 h-7 text-black" />
          </button>

        </div>
      </div>

      {/* Bottom */}
      <button className="p-3 rounded-2xl hover:bg-gray-200">
        <Settings className="w-7 h-7 text-black" />
      </button>

    </div>
  )
}

export default SideHeader