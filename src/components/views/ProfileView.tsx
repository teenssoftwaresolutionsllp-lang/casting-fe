"use client";

import React from "react";
import { useAppContext } from "@/context/AppContext";

interface ProfileViewProps {
  onEditProfileClick: () => void;
  onOpenComments: (videoId: string) => void;
}

export default function ProfileView({ onEditProfileClick, onOpenComments }: ProfileViewProps) {
  const { videos, ownProfile } = useAppContext();

  return (
    <div className="flex-1 max-w-[760px] w-full mx-auto py-8 px-4 space-y-8 pb-24 md:pb-12 select-none">
      {/* Header info */}
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 pb-6 border-b border-appBorder text-center md:text-left">
        <div className="relative w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-full overflow-hidden border-2 border-violet-500 shadow-md">
          <img src={ownProfile.pic || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"} className="w-full h-full object-cover" alt="Profile" />
        </div>

        <div className="space-y-4 flex-1">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <h2 className="text-xl font-black text-appText">{ownProfile.name}</h2>
            <span className="text-[10px] font-bold bg-appDarkBg border border-appBorder text-violet-500 px-3 py-1 rounded-full uppercase">
              {ownProfile.category}
            </span>
            
            <div className="flex gap-2">
              <button 
                onClick={onEditProfileClick}
                className="bg-appCardBg border border-appBorder px-4 py-1.5 rounded-lg text-xs font-bold text-appText hover:bg-appInputBg active:scale-95 transition-all cursor-pointer"
              >
                Edit Profile
              </button>
              <button 
                onClick={() => { alert("Profile link copied!"); }}
                className="bg-appCardBg border border-appBorder px-3 py-1.5 rounded-lg text-xs font-bold text-appText hover:bg-appInputBg active:scale-95 transition-all"
              >
                Share
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 justify-center md:justify-start text-xs border-t border-b border-appBorder/40 py-2.5">
            <div><strong>14</strong> posts</div>
            <div><strong>5.2K</strong> followers</div>
            <div><strong>382</strong> following</div>
          </div>

          <div className="space-y-1.5 text-xs text-appText">
            <p className="font-bold">@{ownProfile.name?.replace(/\s+/g, "").toLowerCase()}</p>
            <p className="text-appTextMuted leading-relaxed max-w-[420px]">{ownProfile.bio}</p>
            {ownProfile.website && (
              <div className="flex items-center justify-center md:justify-start gap-1 text-violet-500 font-bold hover:underline cursor-pointer">
                <span>🔗</span> <a href={`https://${ownProfile.website}`} target="_blank" rel="noreferrer" className="text-xs">{ownProfile.website}</a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Grid of posts */}
      <div className="space-y-4">
        <h3 className="font-black text-sm text-appTextMuted uppercase tracking-wider pl-1">My Portfolio Videos</h3>
        
        <div className="grid grid-cols-3 gap-1.5 md:gap-3">
          {videos
            .filter(v => v.creatorId === "creator-jane")
            .map(v => (
              <div 
                key={v.id}
                onClick={() => {
                  onOpenComments(v.id);
                }}
                className="relative aspect-square rounded-xl overflow-hidden bg-black cursor-pointer group hover:scale-[1.01] transition-transform animate-fadeIn"
              >
                <img src={v.thumb} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt="Grid Cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity">
                  <span className="text-xs font-extrabold text-white flex items-center gap-1">❤️ {v.likesCount}</span>
                  <span className="text-xs font-extrabold text-white flex items-center gap-1">👁️ {v.viewsCount}</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
