import React, { useState } from 'react';
import { User, Calendar, Menu, Users, Sun } from 'lucide-react';
import { Link, NavLink, useOutletContext } from 'react-router-dom';
import { RightOutlined, SunOutlined, UsergroupAddOutlined, UserOutlined } from '@ant-design/icons';

const Profile = () => {
   const { setOpen } = useOutletContext();

  const [formData, setFormData] = useState({
    firstName: 'Olimbek',
    lastName: 'Olimov',
    email: 'usern88@mail.ru',
    role: 'manager'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen text-white">
      {/* Header */}
       <div className="w-full border-b border-neutral-600 px-6 py-4">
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
            <NavLink to="/" className="font-medium text-lg text-white">Profile</NavLink>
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

      <main className="max-w-7xl mx-auto px-12 py-12">
        {/* Profile Header */}
        <div className="flex items-start gap-8 mb-12">
          <div className="relative">
            <div className="w-22 h-22 rounded-full flex items-center justify-center border-7 border-white">
              <User className="w-16 h-16 text-white" />
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-white rounded-full flex items-center justify-center text-black">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold">Olimbek Olimov</h1>
              <span className="px-4 py-1 bg-red-600 rounded text-sm font-medium">manager</span>
            </div>
            <p className="text-white mb-2">usern88@mail.ru</p>
            <div className="flex items-center gap-2 text-gray-400">
              <Calendar className="w-4 text-white" />
              <span className="text-sm text-white">Qo'shilgan:2025-06-04</span>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-2">Profil ma'lumotlari</h2>
          <p className="text-gray-400 mb-8">Shaxsiy ma'lumotlaringizni yangilashingiz mumkin.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-medium mb-2">Ism</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="w-full  bg-neutral-900 border border-neutral-600 rounded-lg px-4 py-3 focus:outline-none focus:border-neutral-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Familiya</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className="w-full  bg-neutral-900 border border-neutral-600 rounded-lg px-4 py-3 focus:outline-none focus:border-neutral-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full  bg-neutral-900 border border-neutral-600 rounded-lg px-4 py-3 focus:outline-none focus:border-neutral-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Rol</label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full  bg-neutral-900 border border-neutral-600 rounded-lg px-4 py-3 focus:outline-none focus:border-neutral-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <button className="px-6 py-2.5 bg-white hover:bg-gray-200 text-black cursor-pointer rounded-lg font-medium transition-colors">
              Parol ni O'zgartirish
            </button>
            <button className="px-6 py-2.5 bg-white text-black hover:bg-gray-200 cursor-pointer rounded-lg font-medium transition-colors">
              O'zgartirish
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;