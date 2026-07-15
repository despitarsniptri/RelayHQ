import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/auth";

import {
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

export default function LoginView() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Function ini dipanggil saat tombol Sign In ditekan
  const handleLogin = async () => {

    try {
      // supaya tombol berubah menjadi "Signing In..."
      setLoading(true);
      // ===========================
      // INI BAGIAN PALING PENTING
      // ===========================
      //
      // login() berasal dari auth.ts
      //
      // auth.ts yang nanti menjalankan:
      //
      // api.post("/login")
      //
      // Jadi LoginView gak perlu tau axios.
      //
      await login(email, password);
      // kalau login berhasil
      navigate("/");
    } catch (err: any) {
      alert(
        err.response?.data?.message ??
        "Login gagal"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      {/* Background Accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
      </div>

      {/* Login Card */}
      <div className="relative w-full max-w-md">

        <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">

          {/* Header */}
          <div className="p-8 border-b border-slate-100 bg-slate-50/70">

            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white">
                <ShieldCheck className="w-6 h-6" />
              </div>

              <div>
                <h1 className="text-xl font-bold text-slate-900 font-display">
                  RelayHQ
                </h1>

                <p className="text-xs text-slate-500">
                  PR Operating System
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Welcome Back
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Sign in to access campaigns, workflows and client operations.
              </p>
            </div>

          </div>

          {/* Body */}
          <div className="p-8 space-y-5">

            {/* Email */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="
                    w-full
                    h-12
                    pl-11
                    pr-4
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    text-sm
                    outline-none
                    focus:border-indigo-500
                    focus:ring-4
                    focus:ring-indigo-500/10
                  "
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-bold text-slate-400 mb-2">
                Password
              </label>

              <div className="relative">

                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="
                    w-full
                    h-12
                    pl-11
                    pr-12
                    rounded-2xl
                    border
                    border-slate-200
                    bg-white
                    text-sm
                    outline-none
                    focus:border-indigo-500
                    focus:ring-4
                    focus:ring-indigo-500/10
                  "
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="
                    absolute
                    right-4
                    top-1/2
                    -translate-y-1/2
                    text-slate-400
                    hover:text-slate-700
                  "
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>

              </div>
            </div>

            {/* Remember */}
            <div className="flex items-center justify-between">

              <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  className="accent-indigo-600"
                />
                Remember me
              </label>

              <button
                className="
                  text-sm
                  font-medium
                  text-indigo-600
                  hover:text-indigo-700
                "
              >
                Forgot password?
              </button>

            </div>

            {/* Login Button */}
            <button onClick={handleLogin} disabled={loading}
              className="
                w-full
                h-12
                rounded-2xl
                bg-indigo-600
                hover:bg-indigo-700
                transition-all
                text-white
                font-semibold
                flex
                items-center
                justify-center
                gap-2
              "
            >
              {loading ? "Signing In..." : "Sign In"}
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

          {/* Footer */}
          <div className="px-8 py-5 border-t border-slate-100 bg-slate-50/60">

            <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
              <span>Powered by RelayHQ Platform</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}