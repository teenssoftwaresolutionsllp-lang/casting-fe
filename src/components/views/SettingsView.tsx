"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

interface SettingsViewProps {
  onBackClick: () => void;
  onMyApplicationsClick: () => void;
  onNotificationsClick: () => void;
  onLogoutSuccess: () => void;
  onPrivacyClick: () => void;
  onTermsClick: () => void;
}

export default function SettingsView({
  onBackClick,
  onMyApplicationsClick,
  onNotificationsClick,
  onLogoutSuccess,
  onPrivacyClick,
  onTermsClick
}: SettingsViewProps) {
  const { theme, setTheme, logout } = useAppContext();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleLogout = () => {
    logout();
    onLogoutSuccess();
  };

  return (
    <div className="flex-1 max-w-[580px] w-full mx-auto py-6 px-4 space-y-6 pb-20 md:pb-8 select-none">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-appBorder pb-3 select-none">
        <button 
          type="button"
          onClick={onBackClick} 
          className="text-xs font-bold text-appText hover:text-appTextMuted cursor-pointer"
          aria-label="Back"
        >
          ← Back
        </button>
        <h2 className="text-sm font-black text-appText uppercase tracking-wider mx-auto pr-10">Settings</h2>
      </div>

      {/* Menu List */}
      <div className="bg-appCardBg border border-appBorder rounded-2xl overflow-hidden shadow-app divide-y divide-appBorder">
        {/* Dark Mode Toggle */}
        <div className="flex justify-between items-center px-5 py-4">
          <span className="text-xs font-bold text-appText">Dark Mode</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={theme === "dark"}
              onChange={(e) => setTheme(e.target.checked ? "dark" : "light")}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-appBorder rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-violet-500"></div>
          </label>
        </div>

        {/* Notifications Toggle */}
        <div className="flex justify-between items-center px-5 py-4">
          <span className="text-xs font-bold text-appText">Notifications</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-appBorder rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-violet-500"></div>
          </label>
        </div>

        {/* My Applications Item */}
        <button 
          type="button"
          onClick={onMyApplicationsClick}
          className="w-full flex justify-between items-center px-5 py-4 hover:bg-appInputBg text-left cursor-pointer transition-colors"
        >
          <span className="text-xs font-bold text-appText">My Applications</span>
          <span className="text-xs text-appTextMuted font-bold">›</span>
        </button>

        {/* Notifications Item */}
        <button 
          type="button"
          onClick={onNotificationsClick}
          className="w-full flex justify-between items-center px-5 py-4 hover:bg-appInputBg text-left cursor-pointer transition-colors"
        >
          <span className="text-xs font-bold text-appText">Notifications</span>
          <span className="text-xs text-appTextMuted font-bold">›</span>
        </button>

        {/* Terms of Service Item */}
        <button 
          type="button"
          onClick={onTermsClick}
          className="w-full flex justify-between items-center px-5 py-4 hover:bg-appInputBg text-left cursor-pointer transition-colors"
        >
          <span className="text-xs font-bold text-appText">Terms of Service</span>
          <span className="text-xs text-appTextMuted font-bold">›</span>
        </button>

        {/* Privacy Policy Item */}
        <button 
          type="button"
          onClick={onPrivacyClick}
          className="w-full flex justify-between items-center px-5 py-4 hover:bg-appInputBg text-left cursor-pointer transition-colors"
        >
          <span className="text-xs font-bold text-appText">Privacy Policy</span>
          <span className="text-xs text-appTextMuted font-bold">›</span>
        </button>

        {/* Log Out Item */}
        <button 
          type="button"
          onClick={handleLogout}
          className="w-full flex justify-between items-center px-5 py-4 hover:bg-red-500/5 text-left cursor-pointer transition-colors"
        >
          <span className="text-xs font-bold text-red-500">Log Out</span>
        </button>
      </div>
    </div>
  );
}
