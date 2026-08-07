"use client";

import React from "react";

interface SplashViewProps {
  onSignUp: () => void;
  onLogIn: () => void;
}

export default function SplashView({ onSignUp, onLogIn }: SplashViewProps) {
  return (
    <div className="flex-1 flex items-center justify-center min-h-screen px-6 py-12 bg-appBg">
      <div className="max-w-[400px] w-full text-center space-y-8 bg-appCardBg border border-appBorder p-8 rounded-3xl shadow-app animate-fadeIn">
        <div className="space-y-3">
          <div className="text-7xl animate-pulse select-none">🎬</div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-orange-400 to-violet-500 bg-clip-text text-transparent">
            Talent Casting
          </h1>
          <p className="text-sm text-appTextMuted font-medium">
            Find Opportunities. Connect. Create.
          </p>
        </div>

        <div className="flex flex-col gap-3.5 pt-4">
          <button 
            onClick={onSignUp}
            className="w-full bg-primary-gradient py-3.5 px-6 rounded-2xl text-sm font-bold text-white shadow-lg active:scale-[0.98] transition-transform cursor-pointer"
          >
            Sign Up
          </button>
          <button 
            onClick={onLogIn}
            className="w-full bg-appInputBg border border-appBorder py-3.5 px-6 rounded-2xl text-sm font-bold text-appText hover:bg-appCardBg active:scale-[0.98] transition-transform cursor-pointer"
          >
            Log In
          </button>
        </div>
      </div>
    </div>
  );
}
