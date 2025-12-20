import { DeleteOutlined, EditOutlined, FieldTimeOutlined, RightOutlined, SunOutlined, UsergroupAddOutlined, UserOutlined } from "@ant-design/icons";
import { Sun, User, Users } from "lucide-react";
import React from "react";
import { NavLink, useOutletContext } from "react-router-dom";

const Kurslar = () => {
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
            <NavLink to="/" className="font-medium text-lg text-white">Guruhlar</NavLink>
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

      <div className="flex items-center justify-between px-3 mb-5">
        <h2 className="text-white text-[35px] font-semibold">Kurslar</h2>
        <button className="bg-amber-50 rounded-md w-40 flex gap-3 items-center p-1 justify-center">
          <span className="text-[20px] font-semibold">+</span>
          <span className="text-[15px] font-semibold">Kurs Qo`shish</span>
        </button>
      </div>
      <div className="px-4 flex items-center gap-5">
        <div className="w-[420px] border border-neutral-800 rounded-2xl py-6 px-5">
          <h3 className="flex items-center justify-between">
            <span className="text-[25px] font-semibold text-white">Beckend</span>
            <span className="text-[14px] text-white font-semibold bg-stone-800 px-4 py-1 rounded-md">1,400,000 UZS</span>
          </h3>
          <p className="text-neutral-600 font-semibold mb-5">Beckend</p>
          <p className="text-white font-semibold flex items-center gap-3 mb-2"><FieldTimeOutlined />8 oy</p>
          <p className="text-white font-semibold flex items-center gap-3 mb-4"><UsergroupAddOutlined />15 student</p>
          <div className="flex  items-center justify-between">
            <button className="flex items-center gap-1 text-white font-semibold border px-2 py-1 border-neutral-600 rounded-md cursor-pointer"><EditOutlined />Edit</button>
            <button className="bg-red-500 cursor-pointer hover:bg-red-700 py-1 font-semibold flex items-center gap-1 text-white px-3 rounded-md"><DeleteOutlined />O`chirish</button>
            <button className="bg-blue-500 cursor-pointer hover:bg-blue-700 py-1 font-semibold flex items-center gap-1 text-white px-3 rounded-md">Muzlatish</button>
          </div>
        </div>

        <div className="w-[420px] border border-neutral-800 rounded-2xl py-6 px-5">
          <h3 className="flex items-center justify-between">
            <span className="text-[25px] font-semibold text-white">ingliz tili</span>
            <span className="text-[14px] text-white font-semibold bg-stone-800 px-4 py-1 rounded-md">1,000,000 UZS</span>
          </h3>
          <p className="text-neutral-600 font-semibold mb-5">Beckend</p>
          <p className="text-white font-semibold flex items-center gap-3 mb-2"><FieldTimeOutlined />1 yil</p>
          <p className="text-white font-semibold flex items-center gap-3 mb-4"><UsergroupAddOutlined />15 student</p>
          <div className="flex  items-center justify-between">
            <button className="flex items-center gap-1 text-white font-semibold border px-2 py-1 border-neutral-600 rounded-md cursor-pointer"><EditOutlined />Edit</button>
            <button className="bg-red-500 cursor-pointer hover:bg-red-700 py-1 font-semibold flex items-center gap-1 text-white px-3 rounded-md"><DeleteOutlined />O`chirish</button>
            <button className="bg-blue-500 cursor-pointer hover:bg-blue-700 py-1 font-semibold flex items-center gap-1 text-white px-3 rounded-md">Muzlatish</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Kurslar