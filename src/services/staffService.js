import axios from "../api/axios";

// 1️⃣ Barcha menagerlarni olish
export const getAllManagers = async () => {
  const res = await axios.get("/staff/all-managers");
  return res.data;
};

// 2️⃣ Yangi menager yaratish
export const createManager = async (managerData) => {
  const res = await axios.post("/staff/create-manager", managerData);
  return res.data;
};

// 3️⃣ Mavjud menagerni tahrirlash
export const editManager = async (id, managerData) => {
  const res = await axios.put(`/staff/edited-manager/${id}`, managerData);
  return res.data;
};
