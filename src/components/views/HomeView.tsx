"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import VideoCard from "@/components/VideoCard";

interface HomeViewProps {
  onViewCreator: (creatorId: string) => void;
  onOpenComments: (videoId: string) => void;
  onNavigate: (view: string) => void;
  onSelectCreator: (creatorId: string) => void;
  onSelectAudition: (auditionId: string) => void;
}

export default function HomeView({
  onViewCreator,
  onOpenComments,
  onNavigate,
  onSelectCreator,
  onSelectAudition
}: HomeViewProps) {
  const {
    videos,
    creators,
    auditions,
    ownProfile,
    toggleFollowCreator
  } = useAppContext();

  const [feedFilter, setFeedFilter] = useState("All");

  return (
    <div className="flex-1 flex flex-col md:flex-row max-w-[935px] w-full mx-auto md:py-8 px-4 gap-8">
      {/* Feed area */}
      <div className="flex-1 max-w-[480px] w-full mx-auto space-y-6">
        
        {/* Category selector slider */}
        <div className="flex gap-2 overflow-x-auto py-2 scrollbar-none select-none">
          {["All", "Films", "Ads", "TV", "Music Videos"].map((category) => (
            <button
              key={category}
              onClick={() => setFeedFilter(category)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                feedFilter === category 
                  ? 'bg-primary-gradient text-white border-transparent' 
                  : 'bg-appCardBg text-appTextMuted border-appBorder hover:text-appText'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Video List */}
        <div className="space-y-6 pb-20 md:pb-8">
          {videos
            .filter(v => feedFilter === "All" || v.category === feedFilter)
            .map(v => (
              <VideoCard 
                key={v.id} 
                video={v}
                onViewCreator={onViewCreator}
                onOpenComments={onOpenComments}
              />
            ))}
        </div>
      </div>

      {/* Desktop right-side widget panel */}
      <div className="hidden lg:block w-[320px] shrink-0 space-y-6 select-none">
        {/* User overview widget */}
        <div className="flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavigate("profile")}
          >
            <img src={ownProfile.pic} className="w-12 h-12 rounded-full object-cover border border-appBorder group-hover:scale-105 transition-transform" alt="Avatar" />
            <div>
              <h4 className="font-bold text-sm text-appText leading-tight">{ownProfile.name}</h4>
              <p className="text-xs text-appTextMuted">@{ownProfile.name?.replace(/\s+/g, "").toLowerCase()}</p>
            </div>
          </div>
          <button onClick={() => onNavigate("settings")} className="text-xs font-bold text-violet-500 hover:text-violet-600 transition-colors">
            Switch
          </button>
        </div>

        {/* Suggested creators */}
        <div className="space-y-4">
          <div className="flex justify-between items-baseline">
            <span className="text-xs font-bold text-appTextMuted uppercase tracking-wider">Suggested for you</span>
            <button onClick={() => onNavigate("explore")} className="text-xs font-bold text-appText hover:text-appTextMuted transition-colors">
              See All
            </button>
          </div>
          
          <div className="space-y-3">
            {creators.slice(0, 3).map(c => (
              <div key={c.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => { onSelectCreator(c.id); }}>
                  <img src={c.pic} className="w-9 h-9 rounded-full object-cover border border-appBorder" alt={c.name} />
                  <div>
                    <h4 className="font-bold text-xs text-appText leading-tight">{c.name}</h4>
                    <p className="text-[10px] text-appTextMuted">{c.category} • {c.followers}</p>
                  </div>
                </div>
                <button 
                  onClick={() => toggleFollowCreator(c.id)}
                  className={`text-xs font-bold hover:text-white transition-colors ${c.following ? 'text-appTextMuted' : 'text-violet-500'}`}
                >
                  {c.following ? 'Following' : 'Follow'}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Audition quick matches */}
        <div className="space-y-4 pt-4 border-t border-appBorder">
          <div className="flex justify-between items-baseline">
            <span className="text-xs font-bold text-appTextMuted uppercase tracking-wider">Matches your profile</span>
            <button onClick={() => onNavigate("auditions")} className="text-xs font-bold text-violet-500 hover:text-violet-600">
              Find Job
            </button>
          </div>

          <div className="bg-appCardBg border border-appBorder rounded-2xl p-4 space-y-3">
            {auditions.slice(0, 2).map(a => (
              <div 
                key={a.id} 
                onClick={() => { onSelectAudition(a.id); }}
                className="cursor-pointer group hover:bg-appDarkBg/40 p-2 rounded-xl transition-all"
              >
                <h4 className="font-bold text-xs text-appText group-hover:text-violet-500 leading-tight truncate">{a.title}</h4>
                <p className="text-[10px] text-appTextMuted mt-1">{a.role} • {a.location}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
