"use client";

import React from "react";
import { useAppContext } from "@/context/AppContext";

interface OtherProfileViewProps {
  creatorId: string;
  onBackClick: () => void;
  onMessageClick: (chatId: string) => void;
  onOpenComments: (videoId: string) => void;
}

export default function OtherProfileView({
  creatorId,
  onBackClick,
  onMessageClick,
  onOpenComments
}: OtherProfileViewProps) {
  const { creators, videos, toggleFollowCreator, startChat } = useAppContext();
  const creator = creators.find(c => c.id === creatorId);

  if (!creator) return null;
  const matchVids = videos.filter(v => v.creatorId === creator.id);

  return (
    <div className="flex-1 max-w-[760px] w-full mx-auto py-8 px-4 space-y-8 pb-24 md:pb-12 select-none animate-fadeIn">
      <div className="flex items-center gap-3 select-none">
        <button 
          onClick={onBackClick} 
          className="p-2 border border-appBorder rounded-full bg-appCardBg hover:bg-appInputBg text-appText font-bold text-xs"
          aria-label="Go back"
        >
          ←
        </button>
        <div>
          <h2 className="text-lg font-black text-appText">{creator.handle}</h2>
          <p className="text-xs text-appTextMuted">Creator profile card</p>
        </div>
      </div>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 pb-6 border-b border-appBorder text-center md:text-left">
        <div className="relative w-24 h-24 md:w-28 md:h-28 shrink-0 rounded-full overflow-hidden border-2 border-violet-500 shadow-md">
          <img src={creator.pic} className="w-full h-full object-cover" alt="Profile" />
        </div>

        <div className="space-y-4 flex-1">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <h2 className="text-xl font-black text-appText">{creator.name}</h2>
            <span className="text-[10px] font-bold bg-appDarkBg border border-appBorder text-violet-500 px-3 py-1 rounded-full uppercase">
              {creator.category}
            </span>
            
            <div className="flex gap-2">
              <button 
                onClick={() => toggleFollowCreator(creator.id)}
                className={`px-6 py-1.5 rounded-lg text-xs font-bold active:scale-95 transition-all cursor-pointer ${
                  creator.following 
                    ? 'bg-appCardBg border border-appBorder text-appText hover:bg-appInputBg' 
                    : 'bg-primary-gradient text-white shadow-sm'
                }`}
              >
                {creator.following ? 'Following ✓' : 'Follow'}
              </button>
              <button 
                onClick={() => {
                  const cid = startChat(creator.id, creator.name, creator.pic);
                  onMessageClick(cid);
                }}
                className="bg-appCardBg border border-appBorder px-4 py-1.5 rounded-lg text-xs font-bold text-appText hover:bg-appInputBg active:scale-95 transition-all cursor-pointer"
              >
                Message
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 justify-center md:justify-start text-xs border-t border-b border-appBorder/40 py-2.5">
            <div><strong>{matchVids.length}</strong> posts</div>
            <div><strong>{creator.followers}</strong> followers</div>
            <div><strong>491</strong> following</div>
          </div>

          <div className="space-y-1.5 text-xs text-appText">
            <p className="font-bold">{creator.handle}</p>
            <p className="text-appTextMuted leading-relaxed max-w-[420px]">{creator.bio}</p>
          </div>
        </div>
      </div>

      {/* Grid of posts */}
      <div className="space-y-4">
        <h3 className="font-black text-sm text-appTextMuted uppercase tracking-wider pl-1">Portfolio Videos</h3>
        
        {matchVids.length === 0 ? (
          <div className="bg-appCardBg border border-appBorder p-8 rounded-xl text-center text-appTextMuted text-xs">
            No portfolio uploads yet.
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1.5 md:gap-3">
            {matchVids.map(v => (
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
        )}
      </div>
    </div>
  );
}
