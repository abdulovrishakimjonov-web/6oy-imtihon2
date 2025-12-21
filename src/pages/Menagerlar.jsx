import React, { useEffect, useState } from "react";
import axios from "../api/axios";

const Menagerlar = () => {
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const res = await axios.get("/api/staff/all-managers");
        setManagers(res.data.data || []);
      } catch (err) {
        console.error("Xatolik:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchManagers();
  }, []);

  const handleEditManager = (id) => console.log("Tahrirlash:", id);
  const handleAddManager = () => console.log("Yangi manager qo‘shish");

  if (loading) return <p>Yuklanmoqda...</p>;

  return (
    <div>
      <h1>Managers</h1>
      <button onClick={handleAddManager}>Yangi manager qo‘shish</button>
      <ul>
        {managers.map((m) => (
          <li key={m.id}>
            {m.name} - {m.email}
            <button onClick={() => handleEditManager(m.id)}>Tahrirlash</button>
          </li>
        ))}
      </ul> 
    </div>
  );
};

export default Menagerlar;
