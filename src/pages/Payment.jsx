import { RightOutlined } from '@ant-design/icons';
import { Sun, User, Users } from 'lucide-react'
import React from 'react'
import { NavLink, useOutletContext } from 'react-router-dom';

const Payment = () => {
  const { setOpen } = useOutletContext();
  return (
    <div className="w-full">
     <div className="w-full border-b border-neutral-600 px-6 py-4 mb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
           <button
            type="button"
            onClick={() => setOpen(prev => !prev)}
            className="inline-flex items-center justify-center rounded-md transition hover:bg-white/10 size-6"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" />
              <path d="M9 3v18" />
            </svg>
            <span className="sr-only">Toggle Sidebar</span>
          </button>
            <NavLink to="/" className="font-medium text-lg text-white">Asosiy <RightOutlined /></NavLink>

            <NavLink to="/" className="font-medium text-lg text-white">Payment</NavLink>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 border border-neutral-600 bg-neutral-900 rounded-lg hover:bg-neutral-950 cursor-pointer transition">
              <Sun className="w-5 h-5 text-white" />
            </button>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <h3 className="text-white font-medium">Olimbek Olimov</h3>
                <p className="text-gray-400 text-sm flex items-center justify-end gap-1">
                  <Users className="w-4 h-4" />
                  Manager
                </p>
              </div>
              <button className="w-10 h-10 border-2 border-white rounded-full flex items-center justify-center text-white hover:bg-neutral-900 transition">
                <User className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-3 mb-7">
        <h2 className="text-white text-[28px] font-semibold">To`lovlar</h2>
        <button className="bg-amber-50 rounded-md w-40 flex gap-3 items-center p-1 justify-center">
          <span className="text-[20px] font-semibold">+</span>
          <span className="text-[15px] font-semibold">To`lov` Qo`shish</span>
        </button>
      </div>

      <div className='px-6'>
        <div className='w-full border border-neutral-800 rounded-xl flex px-5 py-2.5 items-center gap-40'>
        <NavLink to="" className="text-white text-[15px] font-semibold">Talaba</NavLink>
        <NavLink to="" className="text-white text-[15px] font-semibold">Guruh</NavLink>
        <NavLink to="" className="text-white text-[15px] font-semibold">Miqdor</NavLink>
        <NavLink to="" className="text-white text-[15px] font-semibold">Oy</NavLink>
        <NavLink to="" className="text-white text-[15px] font-semibold">Usul</NavLink>
        <NavLink to="" className="text-white text-[15px] font-semibold">Sana</NavLink>
      </div>
      </div>
    </div>
  )
}

export default Payment