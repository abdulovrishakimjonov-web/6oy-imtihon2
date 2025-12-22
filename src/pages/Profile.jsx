import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Link, useOutletContext } from "react-router-dom";

const Profile = () => {
  const { token } = useAuth();
  const { setOpen } = useOutletContext();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [user, setUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    role: "",
    createdAt: "",
  });

  // 🔹 profilni olish
  useEffect(() => {
    if (!token) return;

    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          "https://admin-crm.onrender.com/api/staff/all-admins",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setUser({
          first_name: res.data.data.first_name,
          last_name: res.data.data.last_name,
          email: res.data.data.email,
          role: res.data.data.role,
          createdAt: res.data.data.createdAt,
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // 🔹 saqlash
  const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(
        "https://admin-crm.onrender.com/api/staff/all-admins",
        {
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Profil yangilandi ✅");
    } catch (err) {
      alert("Xatolik ❌");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-6 text-white">Yuklanmoqda...</div>;

  return (
    <div className="min-h-screen bg-[#0C0A09] text-white px-4 ">
      {/* 🔝 Breadcrumb */}
      <div className="p-[12px] border-neutral-600 flex justify-between mb-4 border-b w-full pl-3">
        <div class="flex items-center gap-4">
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-panel-left size-6"
              aria-hidden="true"
            >
              <rect width="18" height="18" x="3" y="3" rx="2"></rect>
              <path d="M9 3v18"></path>
            </svg>
            <span class="sr-only">Toggle Sidebar</span>
          </button>
          <div>
            <div>
              <div class="flex items-center gap-2 cursor-pointer ">
                <a href="/">
                  <p class="font-medium max-[500px]:text-sm text-[17px] max-[425px]:hidden">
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
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-chevron-right false max-[425px]:hidden"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
                <Link to={"/"} class="max-[500px]:text-sm text-[17px]">
                  Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div>
            <button class="items-center justify-center gap-2  rounded-md text-sm font-medium transition-all outline-none  border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground size-9 flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-moon  absolute h-[1.2rem] w-[1.2rem]  scale-100 transition-all dark:rotate-0 dark:scale-100"
                aria-hidden="true"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
              </svg>
            </button>
          </div>
          <div class="flex items-center  gap-2">
            <div class="flex flex-col items-end">
              <h1 class="max-[500px]:text-sm max-[342px]:hidden">
                Olimbek Olimov
              </h1>
              <p class="flex items-center gap-1 text-sm max-[500px]:text-[12px] max-[342px]:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-users max-[500px]:text-sm"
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
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-circle-user !text-foreground"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <circle cx="12" cy="10" r="3"></circle>
              <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* 👤 Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-10">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border flex items-center justify-center">
            <svg width="30" height="30" fill="none" stroke="currentColor">
              <circle cx="15" cy="15" r="14" />
              <circle cx="15" cy="13" r="4" />
              <path d="M7 25v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2" />
            </svg>
          </div>

          <div>
            <h1 className="text-xl font-semibold">
              {user.first_name} {user.last_name}
            </h1>
            <p className="text-sm text-neutral-400">{user.email}</p>
            <p className="text-sm text-neutral-400 mt-1">Qo‘shilgan: </p>
          </div>
        </div>

        <span className="px-3 py-1 bg-red-600 rounded-full text-sm w-max">
          {user.role}
        </span>
      </div>

      {/* 📄 Form */}
      <div className="max-w-5xl">
        <h2 className="text-lg font-semibold mb-1">Profil ma’lumotlari</h2>
        <p className="text-sm text-neutral-400 mb-6">
          Shaxsiy ma’lumotlaringizni yangilashingiz mumkin.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-neutral-400">Ism</label>
            <input
              name="first_name"
              value={user.first_name}
              onChange={handleChange}
              className="mt-1 w-full h-11 px-4 rounded-lg bg-neutral-900 border border-neutral-700 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-neutral-400">Familiya</label>
            <input
              name="last_name"
              value={user.last_name}
              onChange={handleChange}
              className="mt-1 w-full h-11 px-4 rounded-lg bg-neutral-900 border border-neutral-700 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-neutral-400">Email</label>
            <input
              name="email"
              value={user.email}
              onChange={handleChange}
              className="mt-1 w-full h-11 px-4 rounded-lg bg-neutral-900 border border-neutral-700 outline-none"
            />
          </div>

          <div>
            <label className="text-sm text-neutral-400">Rol</label>
            <input
              value={user.role}
              disabled
              className="mt-1 w-full h-11 px-4 rounded-lg bg-neutral-800 border border-neutral-700 text-neutral-400 cursor-not-allowed"
            />
          </div>
        </div>

        {/* 🔘 Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-8">
          <button className="h-11 px-6 rounded-lg bg-white text-black">
            Parolni o‘zgartirish
          </button>

          <button
            onClick={handleSave}
            disabled={saving}
            className="h-11 px-6 rounded-lg bg-white text-black font-medium disabled:opacity-60"
          >
            {saving ? "Saqlanmoqda..." : "O‘zgartirish"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
