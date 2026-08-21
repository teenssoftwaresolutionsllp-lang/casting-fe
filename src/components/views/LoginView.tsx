"use client";

import React, { useState, FormEvent } from "react";
import { useAppContext } from "@/context/AppContext";

interface LoginViewProps {
  onSuccess: () => void;
  onSignUpClick: () => void;
  onViewPrivacy: () => void;
  onViewTerms: () => void;
}

export default function LoginView({ onSuccess, onSignUpClick, onViewPrivacy, onViewTerms }: LoginViewProps) {
  const { login } = useAppContext();
  const [loginIdentifier, setLoginIdentifier] = useState("creator@stage.io");
  const [loginPassword, setLoginPassword] = useState("password123");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!loginIdentifier.trim() || !loginPassword.trim()) {
      alert("Please fill in email and password!");
      return;
    }
    login(loginIdentifier, loginPassword);
    onSuccess();
  };

  return (
    <div className="flex-1 flex flex-col justify-between items-center min-h-screen px-4 py-8 bg-appBg">
      {/* Top spacer to center card */}
      <div className="flex-1 flex items-center justify-center w-full">
        <div className="max-w-[400px] w-full bg-appCardBg border border-appBorder rounded-3xl p-8 shadow-app space-y-6 animate-fadeIn">
        <div className="text-center space-y-1">
          <span className="text-4xl select-none">🎭</span>
          <h2 className="text-xl font-bold text-appText">Welcome Back</h2>
          <p className="text-xs text-appTextMuted">Log in to discover outstanding opportunities</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-appText">Email or Phone</label>
            <input 
              type="text" 
              value={loginIdentifier}
              onChange={(e) => setLoginIdentifier(e.target.value)}
              className="w-full h-12 px-4 rounded-xl bg-appInputBg border border-appBorder text-sm text-appText focus:outline-none focus:border-violet-500 transition-colors"
              placeholder="e.g. john@example.com"
            />
          </div>
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-appText">Password</label>
            <input 
              type={showPassword ? "text" : "password"} 
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              className="w-full h-12 px-4 rounded-xl bg-appInputBg border border-appBorder text-sm text-appText focus:outline-none focus:border-violet-500 transition-colors"
              placeholder="Enter password"
            />
            <div className="flex items-center gap-2 pt-1">
              <input 
                type="checkbox" 
                id="login-show"
                checked={showPassword} 
                onChange={(e) => setShowPassword(e.target.checked)}
                className="rounded border-appBorder text-violet-500 focus:ring-0 focus:ring-offset-0 bg-appInputBg" 
              />
              <label htmlFor="login-show" className="text-xs text-appTextMuted cursor-pointer">Show Password</label>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full h-12 bg-primary-gradient text-white rounded-xl font-bold text-sm shadow-md active:scale-95 transition-transform cursor-pointer"
          >
            LOG IN
          </button>
        </form>

        <div className="text-center pt-2">
          <button 
            onClick={() => alert("Password reset link sent!")} 
            className="text-xs font-bold text-appTextMuted hover:underline"
          >
            Forgot Password?
          </button>
        </div>

        <div className="flex items-center gap-3 py-2 text-xs text-appTextMuted">
          <hr className="flex-1 border-appBorder" />
          <span>OR</span>
          <hr className="flex-1 border-appBorder" />
        </div>

        <div className="space-y-2">
          <button 
            onClick={() => { login(); onSuccess(); }} 
            className="w-full h-11 border border-appBorder rounded-xl text-xs font-bold text-appText hover:bg-appInputBg transition-colors"
          >
            <span className="font-extrabold text-blue-500 mr-1.5">G</span> Continue with Google
          </button>
          <button 
            onClick={() => { login(); onSuccess(); }} 
            className="w-full h-11 border border-appBorder rounded-xl text-xs font-bold text-appText hover:bg-appInputBg transition-colors"
          >
            <span className="mr-1.5"></span> Continue with Apple
          </button>
        </div>

        <div className="text-center pt-4 border-t border-appBorder text-xs text-appTextMuted">
          Don&apos;t have an account?{" "}
          <button onClick={onSignUpClick} className="font-bold text-violet-500 hover:underline">
            Sign Up
          </button>
        </div>
      </div>
    </div>

      {/* Footer */}
      <footer className="w-full text-center text-[10px] text-appTextMuted pt-6 border-t border-appBorder/10 select-none">
        <div className="flex justify-center gap-3.5 flex-wrap">
          <button onClick={onViewPrivacy} className="hover:underline hover:text-appText transition-colors">Privacy Policy</button>
          <span>•</span>
          <button onClick={onViewTerms} className="hover:underline hover:text-appText transition-colors">Terms & Conditions</button>
        </div>
        <p className="mt-2.5">© 2026 Talent Casting. All rights reserved.</p>
      </footer>
    </div>
  );
}
