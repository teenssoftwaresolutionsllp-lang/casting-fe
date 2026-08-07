"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

interface ExploreViewProps {
  onSelectCreator: (creatorId: string) => void;
}

export default function ExploreView({ onSelectCreator }: ExploreViewProps) {
  const { creators, toggleFollowCreator } = useAppContext();
  const [exploreSearch, setExploreSearch] = useState("");
  const [exploreFilter, setExploreFilter] = useState("All");

  return (
    <div className="flex-1 max-w-[620px] w-full mx-auto py-6 px-4 space-y-6 pb-20 md:pb-8">
      <div className="space-y-1 font-sans">
        <h2 className="text-xl font-black text-appText">Discover Talent</h2>
        <p className="text-xs text-appTextMuted">Search and follow fellow creative professionals</p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input 
          type="text" 
          placeholder="🔍 Search creators by name, skill, or role..."
          value={exploreSearch}
          onChange={(e) => setExploreSearch(e.target.value)}
          className="w-full h-11 pl-10 pr-4 bg-appCardBg border border-appBorder rounded-full text-xs text-appText placeholder-appTextMuted focus:outline-none focus:border-violet-500"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none select-none">
        {["All", "Actor", "Model", "Dancer", "Singer"].map((cat) => (
          <button
            key={cat}
            onClick={() => setExploreFilter(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
              exploreFilter === cat 
                ? 'bg-primary-gradient text-white border-transparent' 
                : 'bg-appCardBg text-appTextMuted border-appBorder hover:text-appText'
            }`}
          >
            {cat}s
          </button>
        ))}
      </div>

      {/* Creators list */}
      <div className="space-y-3">
        {creators
          .filter(c => {
            const matchesSearch = c.name.toLowerCase().includes(exploreSearch.toLowerCase()) || c.category.toLowerCase().includes(exploreSearch.toLowerCase());
            const matchesFilter = exploreFilter === "All" || c.category === exploreFilter;
            return matchesSearch && matchesFilter;
          })
          .map(c => (
            <div key={c.id} className="bg-appCardBg border border-appBorder rounded-2xl p-4 flex items-center justify-between shadow-app animate-fadeIn">
              <div 
                className="flex items-center gap-3.5 cursor-pointer group"
                onClick={() => onSelectCreator(c.id)}
              >
                <img src={c.pic} className="w-12 h-12 rounded-full object-cover border-2 border-violet-500/20 group-hover:scale-105 transition-transform" alt={c.name} />
                <div>
                  <h4 className="font-bold text-sm text-appText leading-tight">{c.name}</h4>
                  <p className="text-xs text-appTextMuted mt-0.5">{c.category} • {c.followers} followers</p>
                </div>
              </div>
              <button 
                onClick={() => toggleFollowCreator(c.id)}
                className={`h-9 px-5 rounded-full text-xs font-bold active:scale-95 transition-all cursor-pointer ${
                  c.following 
                    ? 'bg-appDarkBg text-appTextMuted border border-appBorder hover:text-appText' 
                    : 'bg-primary-gradient text-white shadow-sm'
                }`}
              >
                {c.following ? 'Following ✓' : 'Follow'}
              </button>
            </div>
          ))}
      </div>
    </div>
  );
}
