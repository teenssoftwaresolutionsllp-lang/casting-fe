"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

interface MyApplicationsViewProps {
  onBackClick: () => void;
}

export default function MyApplicationsView({ onBackClick }: MyApplicationsViewProps) {
  const { applications, withdrawApplication } = useAppContext();
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredApps = applications.filter(ap => {
    if (activeFilter === "All") return true;
    return ap.status === activeFilter;
  });

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "ACCEPTED":
        return "bg-emerald-500 text-white";
      case "REJECTED":
        return "bg-red-500 text-white";
      case "SHORTLISTED":
        return "bg-violet-500 text-white";
      case "PENDING":
      default:
        return "bg-amber-500 text-white";
    }
  };

  return (
    <div className="flex-1 max-w-[620px] w-full mx-auto py-6 px-4 space-y-6 pb-20 md:pb-8">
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
        <h2 className="text-sm font-black text-appText uppercase tracking-wider mx-auto pr-10">My Applications</h2>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none select-none">
        {["All", "PENDING", "SHORTLISTED", "ACCEPTED", "REJECTED"].map(status => (
          <button
            key={status}
            type="button"
            onClick={() => setActiveFilter(status)}
            className={`px-6 py-2.5 rounded-full text-[11px] font-bold border transition-all cursor-pointer whitespace-nowrap flex items-center justify-center ${
              activeFilter === status 
                ? 'bg-primary-gradient text-white border-transparent' 
                : 'bg-appInputBg text-appTextMuted border-appBorder hover:text-appText'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-4 animate-fadeIn">
        {filteredApps.length === 0 ? (
          <div className="bg-appCardBg border border-appBorder rounded-2xl p-8 text-center text-appTextMuted shadow-app">
            <p className="text-4xl mb-2">📋</p>
            <p className="text-sm font-bold">No active submissions</p>
            <p className="text-xs mt-1">Apply to audition briefs on the Casting Board</p>
          </div>
        ) : (
          filteredApps.map(ap => (
            <div key={ap.id} className="bg-appCardBg border border-appBorder rounded-2xl p-5 shadow-app space-y-3.5">
              <div className="flex justify-between items-start gap-4">
                <h4 className="font-extrabold text-sm text-appText leading-tight">{ap.auditionTitle}</h4>
                <span className={`text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${getStatusStyle(ap.status)}`}>
                  {ap.status}
                </span>
              </div>
              
              <p className="text-xs text-appTextMuted">Role: {ap.role}</p>

              <div className="text-xs bg-appInputBg border border-appBorder p-3.5 rounded-xl leading-relaxed text-appText">
                <strong className="text-appText font-bold">Decision Update:</strong> {ap.details}
              </div>

              <div className="flex justify-between items-center text-[10px] text-appTextMuted pt-1.5 border-t border-appBorder">
                <span>Applied: {ap.appliedDate === "Just now" ? "Just now" : `${ap.appliedDate}`}</span>
                <button 
                  type="button"
                  onClick={() => {
                    if (confirm("Are you sure you want to withdraw this application?")) {
                      withdrawApplication(ap.id);
                    }
                  }}
                  className="font-bold text-red-500 hover:underline cursor-pointer"
                >
                  Withdraw
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
