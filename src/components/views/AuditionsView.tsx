"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

interface AuditionsViewProps {
  onPostClick: () => void;
  onSelectAudition: (auditionId: string) => void;
  onApplyAudition: (auditionId: string) => void;
}

export default function AuditionsView({
  onPostClick,
  onSelectAudition,
  onApplyAudition
}: AuditionsViewProps) {
  const { auditions, applications } = useAppContext();
  const [auditionSearch, setAuditionSearch] = useState("");
  const [auditionSort, setAuditionSort] = useState("Latest");
  const [auditionFilter, setAuditionFilter] = useState("All");

  const myPosted = auditions.filter(a => a.postedByMe);

  return (
    <div className="flex-1 max-w-[680px] w-full mx-auto py-6 px-4 space-y-6 pb-20 md:pb-8">
      {/* Header section */}
      <div className="flex justify-between items-center border-b border-appBorder pb-3">
        <h2 className="text-xl font-black text-appText">Auditions</h2>
        <button 
          onClick={onPostClick}
          className="text-sm font-bold text-violet-500 hover:text-violet-600 active:scale-95 transition-transform cursor-pointer"
        >
          + Post
        </button>
      </div>

      {/* Category filters */}
      <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none select-none">
        {["All", "Film", "Ad", "Dancer", "TV"].map(cat => (
          <button
            key={cat}
            onClick={() => setAuditionFilter(cat)}
            className={`px-4 py-2 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
              auditionFilter === cat 
                ? 'bg-primary-gradient text-white border-transparent' 
                : 'bg-appInputBg text-appTextMuted border-appBorder hover:text-appText'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Search & Sort block */}
      <div className="flex gap-3">
        <input 
          type="text"
          placeholder="🔍 Search role, location, project title..."
          value={auditionSearch}
          onChange={(e) => setAuditionSearch(e.target.value)}
          className="flex-1 h-10 px-4 bg-appInputBg border border-appBorder rounded-full text-xs text-appText focus:outline-none"
        />
        <select
          value={auditionSort}
          onChange={(e) => setAuditionSort(e.target.value)}
          className="h-10 px-4 bg-appInputBg border border-appBorder rounded-full text-xs text-appText focus:outline-none select-none"
        >
          <option value="Latest">Latest</option>
          <option value="Deadline">Deadline</option>
        </select>
      </div>

      {/* My Posted Auditions section */}
      {myPosted.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-appText">My Posted Auditions</h3>
          <div className="space-y-3">
            {myPosted.map(a => {
              const applicantCount = applications.filter(ap => ap.auditionId === a.id).length || (a.id === "aud-1" ? 1 : 0);
              return (
                <div key={a.id} className="bg-appCardBg border border-appBorder rounded-2xl p-5 shadow-sm space-y-1">
                  <h4 className="font-extrabold text-sm text-appText leading-tight">{a.title}</h4>
                  <p className="text-xs text-appTextMuted">{applicantCount} applicant(s) · {a.location}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* All Auditions section */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-appText">All Auditions</h3>
        <div className="space-y-4">
          {auditions
            .filter(a => {
              const matchesSearch = a.title.toLowerCase().includes(auditionSearch.toLowerCase()) || 
                                    a.role.toLowerCase().includes(auditionSearch.toLowerCase()) || 
                                    a.location.toLowerCase().includes(auditionSearch.toLowerCase());
              const matchesFilter = auditionFilter === "All" || a.category === auditionFilter;
              return matchesSearch && matchesFilter;
            })
            .sort((a, b) => {
              if (auditionSort === "Deadline") return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
              return b.id.localeCompare(a.id);
            })
            .map(a => {
              const hasApplied = applications.some(ap => ap.auditionId === a.id);
              return (
                <div key={a.id} className="bg-appCardBg border border-appBorder rounded-2xl p-5 shadow-app space-y-4 animate-fadeIn">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold bg-violet-500/10 text-violet-500 px-3 py-1 rounded-full select-none">{a.category}</span>
                      <h3 className="font-extrabold text-base text-appText mt-2.5 leading-tight">{a.title}</h3>
                      <p className="text-xs text-appTextMuted mt-1">{a.role}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs text-appText border-t border-appBorder pt-3">
                    <div className="flex items-center gap-1.5">📍 {a.location}</div>
                    <div className="flex items-center gap-1.5">💰 {a.pay}</div>
                    <div className="flex items-center gap-1.5">📅 Due {a.deadline}</div>
                    <div className="flex items-center gap-1.5">🗣️ {a.lang}</div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button 
                      onClick={() => onSelectAudition(a.id)}
                      className="flex-1 h-10 bg-appInputBg hover:bg-appBorder text-appText text-xs font-bold rounded-xl border border-appBorder active:scale-98 transition-transform cursor-pointer"
                    >
                      View Details
                    </button>
                    <button 
                      disabled={hasApplied}
                      onClick={() => onApplyAudition(a.id)}
                      className={`flex-1 h-10 text-white text-xs font-bold rounded-xl active:scale-98 transition-transform cursor-pointer ${
                        hasApplied ? 'bg-appBorder border border-appBorder cursor-not-allowed opacity-50' : 'bg-primary-gradient shadow-sm'
                      }`}
                    >
                      {hasApplied ? '✓ Applied' : 'Apply Now'}
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
