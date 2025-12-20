import React, { useState } from "react";
import axios from "../api/axios"; 

const Login = () => {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [step, setStep] = useState(1); 
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // 1-qadam: kod yuborish
      if (step === 1) {
        await axios.post("/auth/send-code", {
          email: email // yoki phone
        });

        setStep(2);
      }

      if (step === 2) {
        const res = await axios.post("/auth/login", {
          email: email,
          code: code
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("isAuth", "true");

        alert("Muvaffaqiyatli kirildi!");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Xatolik yuz berdi");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <div className="w-[430px] bg-[#181616] rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-semibold text-white text-center mb-2">
          Xush kelibsiz 👋
        </h2>

        <p className="text-sm text-center text-white mb-6">
          {step === 1
            ? "Emailingizni kiriting, kod yuboramiz"
            : "Emailga kelgan kodni kiriting"}
        </p>

        <div className="mb-4">
          <label className="block text-sm mb-1 text-white">Email</label>
          <input
            type="email"
            placeholder="usern88@mail.ru"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border text-white border-gray-300 bg-[#2B323F] focus:ring-2 focus:ring-gray-300 outline-none"
            required
            disabled={isLoading || step === 2}
          />
        </div>

        {step === 2 && (
          <div className="mb-4">
            <label className="block text-sm mb-1 text-white">Kod</label>
            <input
              type="text"
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full px-4 py-2 rounded-lg border text-white border-gray-300 bg-[#2B323F] focus:ring-2 focus:ring-gray-300 outline-none"
              required
              disabled={isLoading}
            />
          </div>
        )}

        {error && (
          <p className="text-sm text-red-500 mb-3 text-center">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full py-2 bg-white text-black rounded-lg hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading
            ? "Yuklanmoqda..."
            : step === 1
            ? "Kod yuborish"
            : "Kirish"}
        </button>
      </div>
    </div>
  );
};

export default Login;
 