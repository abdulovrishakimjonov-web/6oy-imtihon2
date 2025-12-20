import { RightOutlined, SunOutlined, UsergroupAddOutlined, UserOutlined } from "@ant-design/icons";
import { Sun, User, Users } from "lucide-react";
// import { useEffect, useState } from "react";
// import { getManagers } from "../services/managerService";
import { NavLink, useOutletContext } from "react-router-dom";

const Menagerlar = () => {
  const { setOpen } = useOutletContext();
  //   const [managers, setManagers] = useState([]);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   getManagers()
  //     .then((data) => {
  //       setManagers(data);
  //       setLoading(false);
  //     })
  //     .catch((err) => {
  //       console.error("Error fetching managers:", err);
  //       setLoading(false);
  //     });
  // }, []);

  // if (loading) return <p>Loading managers...</p>;
  // if (managers.length === 0) return <p>No managers found</p>;
  return (
    <div className="w-full">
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
            <NavLink to="/" className="font-medium text-lg text-white">Managerlar</NavLink>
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
    {/* <div>
      <h2>All Managers</h2>
      {managers.map((m) => (
        <div key={m.id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <p><strong>Name:</strong> {m.name}</p>
          <p><strong>Phone:</strong> {m.phone}</p>
          <p><strong>Status:</strong> {m.status}</p>
        </div>
      ))}
    </div> */}


    </div>
  )
}

export default Menagerlar