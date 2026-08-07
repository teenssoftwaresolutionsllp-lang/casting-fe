"use client";

import React from "react";
import { useAppContext } from "@/context/AppContext";

interface NotificationsViewProps {
  onBackClick?: () => void;
}

export default function NotificationsView({ onBackClick }: NotificationsViewProps) {
  const { notifications, clearAllNotifications } = useAppContext();

  return (
    <div className="flex-1 max-w-[580px] w-full mx-auto py-6 px-4 space-y-6 pb-20 md:pb-8">
      {onBackClick && (
        <button 
          type="button"
          onClick={onBackClick} 
          className="text-xs font-bold text-appText hover:text-appTextMuted cursor-pointer"
        >
          ← Back
        </button>
      )}
      <div className="flex justify-between items-center font-sans">
        <div className="space-y-1">
          <h2 className="text-xl font-black text-appText">Notifications</h2>
          <p className="text-xs text-appTextMuted">Latest activity on your profile</p>
        </div>
        <button 
          type="button"
          onClick={clearAllNotifications}
          className="text-xs font-bold text-error hover:underline cursor-pointer"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="bg-appCardBg border border-appBorder p-12 text-center text-appTextMuted rounded-2xl shadow-app">
            <p className="text-3xl mb-2">🔔</p>
            <p className="text-xs">No notifications yet.</p>
          </div>
        ) : (
          notifications.map(item => (
            <div 
              key={item.id} 
              className={`border border-appBorder p-4 rounded-2xl shadow-app flex justify-between gap-4 items-start transition-colors animate-fadeIn ${
                item.read ? 'bg-appCardBg' : 'bg-appDarkBg border-l-4 border-l-violet-500'
              }`}
            >
              <div className="space-y-1">
                <h4 className="font-extrabold text-xs text-appText leading-tight">{item.title}</h4>
                <p className="text-xs text-appTextMuted leading-relaxed">{item.text}</p>
              </div>
              <span className="text-[10px] text-appTextMuted shrink-0">{item.time}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
