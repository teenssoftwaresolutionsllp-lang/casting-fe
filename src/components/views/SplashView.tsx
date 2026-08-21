"use client";

import React from "react";

interface SplashViewProps {
  onSignUp: () => void;
  onLogIn: () => void;
  onViewPrivacy: () => void;
  onViewTerms: () => void;
}

export default function SplashView({ onSignUp, onLogIn, onViewPrivacy, onViewTerms }: SplashViewProps) {
  return (
    <div className="flex-1 flex flex-col justify-between items-center min-h-screen px-6 py-8 bg-appBg">
      {/* Top spacer to center card */}
      <div className="flex-1 flex items-center justify-center w-full">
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
