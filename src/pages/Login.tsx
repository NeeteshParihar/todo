import React, { useState } from "react";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

import login from "../services/login";
import { loginSuccess } from "../Features/loginSlice";

const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize react-hook-form with Zod validation schema
  const {
    // register function to connect inputs to the form state
    register,
    // handleSubmit function to wrap the custom onSubmit handler
    handleSubmit,
    // formState to access validation errors
    formState: { errors },
  } = useForm<LoginFormValues>({
    // Use zodResolver to integrate Zod schema validation
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      setLoading(true);
      setError(null);      
      const res = await login(data);    
      dispatch(loginSuccess({ user: res.data.user }));
      navigate("/dashboard", {replace: true});
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative bg-white p-8 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {loading && (
        <div className="absolute inset-0 z-10 bg-white/50 flex items-start">
          <div className="h-1 w-full overflow-hidden">
            <div className="h-full bg-gray-500 animate-progress origin-left"></div>
          </div>
        </div>
      )}

      <h2 className="text-2xl font-bold text-gray-900 mb-6"> Login</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input          
            type="text"
            {...register("email")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
            placeholder="you@example.com"
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          {/* Password input field: uses type="password" for security and connects to react-hook-form via register */}
          <input
            type="password"
            {...register("password")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
            placeholder="••••••••"
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password.message}
            </p>
          )}
        </div>
        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded-lg font-semibold hover:bg-gray-800 transition-colors mt-2"
        >
          Login
        </button>

        {error && (
          <div className="mb-4 p-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg">
            {error}
          </div>
        )}
      </form>
    </div>
  );
}
