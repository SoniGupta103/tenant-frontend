import { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import authService from "../services/authService";
import {
  ShieldCheckIcon,
  EnvelopeIcon,
  EyeIcon,
  EyeSlashIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [globalError, setGlobalError] = useState(null);
  const [loading, setLoading] = useState(false);

  const validators = {
    email: (v) => {
      if (!v) return "Email is required";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter a valid email address";
      return null;
    },
    password: (v) => {
      if (!v) return "Password is required";
      if (v.length < 8) return "Password must be at least 8 characters";
      return null;
    },
  };

  const FieldError = ({ error }) =>
    error ? <div className="mt-1 text-xs sm:text-sm text-red-600">{error}</div> : null;

  const doLogin = async () => {
    setFormErrors({});
    setGlobalError(null);

    const errors = {
      email: validators.email(email.trim()),
      password: validators.password(password),
    };
    Object.keys(errors).forEach((k) => errors[k] === null && delete errors[k]);

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${BASE_URL}/api/token/`, {
        email: email.trim(),
        password,
      });

      authService.saveTokens(res.data.access, res.data.refresh, remember);
      sessionStorage.setItem("tenant_id", res.data.tenant_id ?? 1);
      sessionStorage.setItem("tenant_uuid", res.data.tenant_uuid);
      sessionStorage.setItem("tenant_name", res.data.tenant_name);
      navigate("/subscription-plans");
    } catch (err) {
      setGlobalError(err?.response?.data?.detail || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-sm sm:max-w-md rounded-2xl border border-slate-200 bg-white shadow-lg p-6 sm:p-8">

        {/* Header */}
        <div className="flex flex-col items-center text-center">
          <div className="h-12 w-12 rounded-full bg-primary-50 flex items-center justify-center text-primary-600">
            <ShieldCheckIcon className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl sm:text-3xl font-semibold text-gray-900">Tenant Login</h1>
          <p className="mt-1 text-sm text-gray-500">Log in to continue</p>
        </div>

        {/* Global Error */}
        {globalError && (
          <div className="mt-4 bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
            {globalError}
          </div>
        )}

        {/* Form */}
        <form
          className="mt-6 space-y-4"
          onSubmit={(e) => { e.preventDefault(); if (!loading) doLogin(); }}
        >
          {/* Email */}
          <label className="block">
            <div className="text-sm font-medium text-gray-700 mb-1">Email</div>
            <div className="relative">
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-300 px-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-400 pointer-events-none">
                <EnvelopeIcon className="h-5 w-5" />
              </div>
            </div>
            <FieldError error={formErrors.email} />
          </label>

          {/* Password */}
          <label className="block">
            <div className="text-sm font-medium text-gray-700 mb-1">Password</div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-11 rounded-xl border border-slate-300 px-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary-600 transition"
                tabIndex={-1}
              >
                {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
              </button>
            </div>
            <FieldError error={formErrors.password} />
          </label>

          {/* Remember / Forgot */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <label className="inline-flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              Remember me
            </label>
            <button
              type="button"
              onClick={() => navigate("/forgot_password")}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium transition"
            >
              Forgot password?
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`h-11 w-full rounded-xl text-white font-semibold text-sm shadow transition-all active:scale-[0.98] ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-primary-600 hover:bg-primary-700"
            }`}
          >
            {loading ? "Logging in..." : "Log In"}
          </button>
        </form>

        {/* Signup */}
        <div className="mt-5 text-center text-sm">
          <span className="text-gray-500">Don't have an account? </span>
          <button onClick={() => navigate("/signup")} className="text-primary-600 hover:text-primary-700 font-medium transition">
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}