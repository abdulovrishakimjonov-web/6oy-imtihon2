import React from "react";
import { Menu, Sun, Users, User } from "lucide-react";
import { useOutletContext } from "react-router-dom";
import { Calendar } from 'antd';

const Asosiy = () => {
   const onPanelChange = (value, mode) => {
    console.log(value.format('YYYY-MM-DD'), mode);
  };
  // const [open, setOpen] = React.useState(true);
   const { setOpen } = useOutletContext();

  return (
    <div className="w-full min-h-screen ">
      {/* Header */}
      <div className="w-full border-b border-neutral-600 px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Menu and Title */}
          <div className="flex items-center gap-4">
           <button
            type="button"
            onClick={() => setOpen(prev => !prev)} // ✅ QO‘SHILDI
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
            <h1 className="font-medium text-lg text-white">Asosiy</h1>
          </div>

          {/* Right side - Theme toggle and Profile */}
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

      {/* Dashboard Content */}
      <div className="p-1">
        <h2 className="text-white text-2xl font-semibold">Dashboard</h2>
        <Calendar onPanelChange={onPanelChange} />
      </div>
    </div>
  );
};

export default Asosiy;