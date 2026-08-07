"use client";

import React from "react";
import { useAppContext } from "@/context/AppContext";

interface NavigationProps {
  currentView: string;
  setView: (view: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  badge: boolean;
  badgeValue?: string | number | null;
  iconOutline?: React.ReactNode;
  iconSolid?: React.ReactNode;
  avatar?: boolean;
}

export default function Navigation({ currentView, setView }: NavigationProps) {
  const { chats, notifications, ownProfile, theme, setTheme } = useAppContext();

  // Global indicator for unread chats
  const hasUnreadChat = chats.some((c) => c.unread);
  // Global count for unread notifications
  const unreadNotificationCount = notifications.filter((n) => !n.read).length;

  const navItems: NavItem[] = [
    {
      id: "home",
      label: "Home",
      badge: false,
      iconOutline: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
      ),
      iconSolid: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M11.47 3.822a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 0 1-1.06 1.06L20 13.06v6.19a2.25 2.25 0 0 1-2.25 2.25h-3.75v-4.875c0-.621-.504-1.125-1.125-1.125h-2.25c-.621 0-1.125.504-1.125 1.125V21.5H5.25A2.25 2.25 0 0 1 3 19.25V13.06l-1.06 1.06a.75.75 0 0 1-1.06-1.06l8.69-8.69Z" />
        </svg>
      )
    },
    {
      id: "explore",
      label: "Search",
      badge: false,
      iconOutline: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
        </svg>
      ),
      iconSolid: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      id: "auditions",
      label: "Auditions",
      badge: false,
      iconOutline: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125Z" />
        </svg>
      ),
      iconSolid: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="M4.5 3.75a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V6.75a3 3 0 0 0-3-3h-15Zm.75 4.5a.75.75 0 0 0 0 1.5h13.5a.75.75 0 0 0 0-1.5H5.25Zm0 4.5a.75.75 0 0 0 0 1.5h13.5a.75.75 0 0 0 0-1.5H5.25Z" />
        </svg>
      )
    },
    {
      id: "messages",
      label: "Messages",
      badge: true,
      badgeValue: hasUnreadChat ? "•" : null,
      iconOutline: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a.75.75 0 0 1-1.074-.83l1.248-4.945C4.305 13.9 4 13.01 4 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
        </svg>
      ),
      iconSolid: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path fillRule="evenodd" d="M4.804 21.644A6.707 6.707 0 0 0 6 21.75a6.721 6.721 0 0 0 3.583-1.022c.834.154 1.7.234 2.583.234 4.5 0 8.25-3.358 8.25-7.5 0-4.142-3.75-7.5-8.25-7.5s-8.25 3.358-8.25 7.5c0 1.84.73 3.53 1.93 4.852l-1.042 4.055a.75.75 0 0 0 .933.933ZM9 10.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm6 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm3 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" clipRule="evenodd" />
        </svg>
      )
    },
    {
      id: "notifications",
      label: "Notifications",
      badge: true,
      badgeValue: unreadNotificationCount > 0 ? unreadNotificationCount : null,
      iconOutline: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      ),
      iconSolid: (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
          <path d="m11.645 20.91l-.007-.003l-.003-.001l-.012-.006l-.037-.019l-.114-.057a26.07 26.07 0 0 1-3.6-2.028c-2.9-1.992-5.35-4.49-6.027-6.529C1.192 10.125 1 9.176 1 8.25C1 5.318 3.25 3 6.002 3c1.7 0 3.125.962 3.862 2.373c.738-1.41 2.16-2.373 3.864-2.373C16.5 3 18.75 5.318 18.75 8.25c0 .926-.192 1.875-.87 2.804c-.677 2.037-3.128 4.537-6.026 6.53a26.07 26.07 0 0 1-3.6 2.027l-.113.058l-.038.019l-.012.006l-.004.002l-.006.003L12 21.25l-.355-.34Z" />
        </svg>
      )
    },
    {
      id: "profile",
      label: "Profile",
      badge: false,
      avatar: true
    }
  ];

  const handleNavClick = (id: string) => {
    setView(id);
  };

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <>
      {/* 1. MOBILE TOP HEADER (Sticky) */}
      <header className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-[60px] bg-appBg border-b border-appBorder backdrop-blur-md">
        <div 
          className="text-xl font-extrabold bg-primary-gradient bg-clip-text text-transparent cursor-pointer"
          onClick={() => setView("home")}
        >
          🎬 Talent Casting
        </div>
        <div className="flex items-center gap-4 text-appText">
          <button 
            onClick={() => setView("notifications")} 
            className="relative p-1 hover:scale-105 transition-transform"
            aria-label="View notifications"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
            {unreadNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-error text-white font-bold text-[9px] w-[15px] h-[15px] flex items-center justify-center rounded-full animate-pulse">
                {unreadNotificationCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => setView("settings")} 
            className="p-1 hover:rotate-45 transition-transform duration-300"
            aria-label="Open settings"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.552 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128c.332-.183.582-.495.645-.869L9.594 3.94ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z" />
            </svg>
          </button>
        </div>
      </header>

      {/* 2. DESKTOP LEFT SIDEBAR NAVIGATION */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 w-[240px] xl:w-[280px] bg-appBg border-r border-appBorder p-6 z-40 select-none">
        {/* Brand Logo */}
        <div 
          className="text-2xl font-black bg-primary-gradient bg-clip-text text-transparent mb-10 cursor-pointer pl-2"
          onClick={() => setView("home")}
        >
          🎬 Talent Casting
        </div>

        {/* Links List */}
        <nav className="flex-1 flex flex-col gap-2">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex items-center gap-4 px-3 py-3.5 rounded-xl transition-all duration-200 text-left hover:bg-appDarkBg group ${
                  isActive ? "font-bold text-appText" : "text-appTextMuted hover:text-appText"
                }`}
              >
                <div className={`transition-transform duration-200 group-hover:scale-110 relative`}>
                  {item.avatar ? (
                    <img
                      src={ownProfile.pic || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
                      className={`w-6 h-6 rounded-full object-cover border-2 transition-all ${
                        isActive ? "border-violet-500 scale-105" : "border-transparent"
                      }`}
                      alt="Avatar"
                    />
                  ) : isActive ? (
                    item.iconSolid
                  ) : (
                    item.iconOutline
                  )}

                  {/* Badge */}
                  {item.badge && item.badgeValue && (
                    <span className={`absolute ${item.badgeValue === "•" ? "-top-1 -right-0.5 text-xs text-violet-500 font-black animate-ping" : "-top-1.5 -right-2 bg-error text-white font-extrabold text-[9px] w-[16px] h-[16px] rounded-full flex items-center justify-center animate-pulse"}`}>
                      {item.badgeValue}
                    </span>
                  )}
                </div>
                <span className="text-base hidden md:block">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Bottom Theme & Settings Block */}
        <div className="border-t border-appBorder pt-4 flex flex-col gap-2">
          <button
            onClick={toggleTheme}
            className="flex items-center gap-4 px-3 py-3 rounded-xl transition-all text-appTextMuted hover:text-appText hover:bg-appDarkBg text-left"
          >
            <div className="scale-105">
              {theme === "dark" ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
                </svg>
              )}
            </div>
            <span className="text-base hidden md:block">{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
          </button>
          <button
            onClick={() => setView("settings")}
            className={`flex items-center gap-4 px-3 py-3 rounded-xl transition-all text-left hover:bg-appDarkBg ${
              currentView === "settings" ? "font-bold text-appText bg-appDarkBg" : "text-appTextMuted hover:text-appText"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.43l-1.003.828c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.552 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.43l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128c.332-.183.582-.495.645-.869L9.594 3.94ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z" />
            </svg>
            <span className="text-base hidden md:block">Settings</span>
          </button>
        </div>
      </aside>

      {/* 3. MOBILE BOTTOM TAB BAR (Sticky) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-[64px] bg-appBg border-t border-appBorder flex items-center justify-around z-40 select-none pb-safe">
        {navItems.filter(item => item.id !== "notifications").map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="flex-1 flex flex-col items-center justify-center h-full text-appTextMuted active:scale-95 transition-transform"
            >
              <div className="relative">
                {item.avatar ? (
                  <img
                    src={ownProfile.pic || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
                    className={`w-6 h-6 rounded-full object-cover border-2 ${
                      isActive ? "border-violet-500 scale-105" : "border-transparent"
                    }`}
                    alt="Avatar"
                  />
                ) : isActive ? (
                  item.iconSolid
                ) : (
                  item.iconOutline
                )}

                {/* Badge */}
                {item.badge && item.badgeValue && (
                  <span className={`absolute ${item.badgeValue === "•" ? "-top-1 -right-0.5 text-xs text-violet-500 font-black animate-ping" : "-top-1.5 -right-2 bg-error text-white font-extrabold text-[9px] w-[14px] h-[14px] rounded-full flex items-center justify-center animate-pulse"}`}>
                    {item.badgeValue}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </nav>
    </>
  );
}
