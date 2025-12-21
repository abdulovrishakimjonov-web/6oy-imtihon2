import React from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import Asosiy from "./pages/Asosiy";
import Menagerlar from "./pages/Menagerlar";
import Adminlar from "./pages/Adminlar";
import Ustozlar from "./pages/Ustozlar";
import Studentlar from "./pages/Studentlar";
import Guruhlar from "./pages/Guruhlar";
import Kurslar from "./pages/Kurslar";
import Payment from "./pages/Payment";
import Sozlamalar from "./pages/Sozlamalar";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute"; // ✅ QO‘SHILDI
import AdminsPage from "./pages/Adminlar";

const App = () => {
  return (
    <div className="bg-[#0C0A09] h-200">
      <Routes>

        {/* 🔐 HIMOYALANGAN ROUTELAR */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Asosiy />} />
          <Route path="asosiy" element={<Asosiy />} />
          <Route path="menagerlar" element={<Menagerlar />} />
          <Route path="adminlar" element={<Adminlar />} />
          <Route path="/admins" element={<AdminsPage />} />
          <Route path="ustozlar" element={<Ustozlar />} />
          <Route path="studentlar" element={<Studentlar />} />
          <Route path="guruhlar" element={<Guruhlar />} />
          <Route path="kurslar" element={<Kurslar />} />
          <Route path="payment" element={<Payment />} />
          <Route path="sozlamalar" element={<Sozlamalar />} />
          <Route path="profile" element={<Profile />} />
        </Route>

        {/* 🔓 LOGIN OCHIQ */}
        <Route path="/login" element={<Login />} />

      </Routes>
    </div>
  );
};

export default App;
