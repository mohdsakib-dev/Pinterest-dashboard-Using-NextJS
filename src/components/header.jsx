import { Mic, Search, Upload } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
   <div className="w-auto p-2 bg-white rounded-3xl mt-5 mx-5">
      
      <div className="flex items-center justify-between bg-[#d8d7d1] px-4 py-3 rounded-3xl">

        <div className="flex items-center gap-3 flex-1">
          <Search className="w-6 h-6 text-gray-600" />

          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none w-full text-xl placeholder:text-gray-600 text-black"
          />
        </div>

        <div className="flex items-center gap-5 ml-4">
          <Upload className="w-7 h-7 text-black" />
          <Mic className="w-7 h-7 text-black" />
        </div>

      </div>
    </div>
  )
}
export default Header