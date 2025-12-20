import React, { useState } from "react";
import Header from "../Header";
import { Outlet } from "react-router-dom";

const MainLayout = () => {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex">
      {/* Header = Sidebar */}
      <div
        className={`transition-all duration-300 ${
          open ? "block" : "hidden"
        }`}
      >
        <Header />
      </div>

      {/* Pages */}
      <div className="flex-1">
        <Outlet context={{ open, setOpen }} />
      </div>
    </div>
  );
};

export default MainLayout;
