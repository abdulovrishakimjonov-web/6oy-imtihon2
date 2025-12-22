import React, { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import Header from "../components/Header";
import axios from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Adminlar = () => {
  const [showSearch, setShowSearch] = useState(false);
  const { token } = useAuth();
  const [admins, setAdmins] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
 const { setOpen } = useOutletContext();
  

  useEffect(() => {
    localStorage.setItem("menuOpen", JSON.stringify(open));
  }, [open]);

  useEffect(() => {
    if (!token) {
      console.warn("TOKEN YO'Q");
      setLoading(false);
      return;
    }

    const fetchAdmins = async () => {
      try {
        const res = await axios.get(
          "https://admin-crm.onrender.com/api/staff/all-admins"
        );
        setAdmins(res.data?.data || []);
      } catch (err) {
        console.error("FETCH ADMINS ERROR:", err.response?.data || err.message);
        setAdmins([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAdmins();
  }, [token]);

  const filteredAdmins = admins.filter((admin) => {
    const matchesSearch =
      admin.first_name?.toLowerCase().includes(search.toLowerCase()) ||
      admin.last_name?.toLowerCase().includes(search.toLowerCase()) ||
      admin.email?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All"
        ? true
        : (admin.status || "").toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex w-full min-h-screen bg-[#0C0A09] text-[#EBFAF9]">
      <div className={open ? "block" : "hidden"}>
      </div>

      <div className="flex-1 w-full overflow-x-hidden">
        <div className="p-[12px] border-neutral-600 flex flex-wrap justify-between border-b w-full pl-3">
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
                className="lucide lucide-panel-left size-6"
                aria-hidden="true"
              >
                <rect width="18" height="18" x="3" y="3" rx="2"></rect>
                <path d="M9 3v18"></path>
              </svg>
              <span className="sr-only">Toggle Sidebar</span>
            </button>
            <div>
              <div>
                <div className="flex items-center gap-2 cursor-pointer">
                  <a href="/">
                    <p className="font-medium max-[500px]:text-sm text-[17px] max-[425px]:hidden">
                      Asosiy
                    </p>
                  </a>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-chevron-right false max-[425px]:hidden"
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6"></path>
                  </svg>
                  <Link to={"/"} className="max-[500px]:text-sm text-[17px]">
                    Admins
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div>
              <button className="items-center justify-center gap-2 rounded-md text-sm font-medium transition-all outline-none border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground size-9 flex">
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
                  className="lucide lucide-moon absolute h-[1.2rem] w-[1.2rem] scale-100 transition-all dark:rotate-0 dark:scale-100"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                </svg>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-end">
                <h1 className="max-[500px]:text-sm max-[342px]:hidden">
                  Olimbek Olimov
                </h1>
                <p className="flex items-center gap-1 text-sm max-[500px]:text-[12px] max-[342px]:hidden">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-users max-[500px]:text-sm"
                    aria-hidden="true"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                  Manager
                </p>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="35"
                height="35"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-circle-user !text-foreground"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="10" r="3"></circle>
                <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"></path>
              </svg>
            </div>
          </div>
        </div>
        <div className="w-full flex flex-wrap items-center justify-between pl-4 pr-4 gap-3">
          <h1 className="font1 text-[19px] font-[600]">Aminlar ro'yxati</h1>
          <div className="p-4 flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowSearch((prev) => !prev)}
              className="w-10 h-9 flex items-center justify-center rounded-lg bg-white text-black"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
            </button>

            {showSearch && (
              <input
                type="text"
                placeholder="Qidirish..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
                className="h-9 w-64 max-w-full px-4 rounded-lg border border-neutral-600 text-sm outline-none"
              />
            )}

            <button className="h-9 px-3 flex items-center gap-2 rounded-lg bg-white text-black text-sm font-medium whitespace-nowrap">
              <span className="text-lg leading-none">+</span>
              <span className="hidden sm:inline">Admin Qo'shish</span>
              <span className="sm:hidden">Qo'shish</span>
            </button>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-9 px-2 rounded-lg border border-neutral-600 bg-neutral-900 text-sm outline-none"
            >
              <option value="All">All</option>
              <option value="ta'tilda">Tatilda</option>
              <option value="ishdan bo'shatilgan">Nofaol</option>
            </select>
          </div>
        </div>

        <div className="pt-4 p-4 text-[15px] font1 overflow-x-auto">
          <div className="bg-[#0C0A09] rounded-xl border-b border-neutral-900 overflow-hidden min-w-[800px]">
            <table className="w-full text-left">
              <thead className="border-b border-neutral-600">
                <tr className="text-[14px] text-neutral-400">
                  <th className="px-6 py-4">Ism</th>
                  <th className="px-6 py-4">Familiya</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Rol</th>
                  <th className="px-6 py-4">Holat</th>
                  <th className="px-6 py-4 text-right">Amallar</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  Array.from({ length: 10 }).map((_, i) => (
                    <tr key={i} className="border-b border-neutral-600">
                      <td className="px-6 py-4">
                        <div className="h-4 w-32 rounded-full bg-neutral-800 animate-pulse" />
                      </td>
                      <td className="px-6 py-4">
                        <div className="h-4 w-40 rounded-full bg-neutral-800 animate-pulse" />
                      </td>
                      <td className="px-6 py-4">
                        <div className="h-4 w-56 rounded-full bg-neutral-800 animate-pulse" />
                      </td>
                      <td className="px-6 py-4">
                        <div className="h-4 w-24 rounded-full bg-neutral-800 animate-pulse" />
                      </td>
                      <td className="px-6 py-4">
                        <div className="h-5 w-24 rounded-full bg-neutral-800 animate-pulse" />
                      </td>
                      <td className="px-6 py-4 flex justify-end">
                        <div className="h-4 w-6 rounded-full bg-neutral-800 animate-pulse" />
                      </td>
                    </tr>
                  ))
                ) : filteredAdmins.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="py-6 text-center text-gray-400">
                      Hech qanday admin topilmadi
                    </td>
                  </tr>
                ) : (
                  filteredAdmins.map((admin) => (
                    <tr
                      key={admin._id || admin.id}
                      className="border-b border-neutral-600 last:border-b-0 hover:bg-neutral-800 transition"
                    >
                      <td className="px-6 py-4">{admin.first_name}</td>
                      <td className="px-6 py-4">{admin.last_name}</td>
                      <td className="px-6 py-4 text-white">{admin.email}</td>
                      <td className="px-6 py-4">{admin.role}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-[15px] font-medium
              ${
                admin.status === "faol"
                  ? ""
                  : admin.status === "tatilda"
                  ? ""
                  : ""
              }`}
                        >
                          {admin.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">...</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Adminlar;