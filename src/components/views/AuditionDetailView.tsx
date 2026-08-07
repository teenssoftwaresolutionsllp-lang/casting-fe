"use client";

import React from "react";
import { useAppContext } from "@/context/AppContext";

interface AuditionDetailViewProps {
  auditionId: string;
  onBackClick: () => void;
  onApplyClick: () => void;
}

export default function AuditionDetailView({
  auditionId,
  onBackClick,
  onApplyClick
}: AuditionDetailViewProps) {
  const { auditions, applications } = useAppContext();
  const audition = auditions.find(a => a.id === auditionId);

  if (!audition) return null;
  const hasApplied = applications.some(ap => ap.auditionId === audition.id);

  return (
    <div className="flex-1 max-w-[620px] w-full mx-auto py-6 px-4 space-y-6 pb-20 md:pb-8">
      <div className="flex items-center gap-3 select-none">
        <button 
          onClick={onBackClick} 
          className="p-2 border border-appBorder rounded-full bg-appCardBg hover:bg-appInputBg text-appText font-bold text-xs"
          aria-label="Go back to auditions board"
        >
          ←
        </button>
        <div>
          <h2 className="text-lg font-black text-appText">Audition Details</h2>
          <p className="text-xs text-appTextMuted">Full project specifications</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Header card */}
        <div className="bg-appCardBg border border-appBorder p-5 rounded-2xl shadow-app space-y-2">
          <h3 className="text-xl font-extrabold text-violet-500">{audition.title}</h3>
          <p className="text-xs text-appTextMuted">Posted {audition.postDate}</p>
        </div>

        {/* Specs */}
        <div className="bg-appCardBg border border-appBorder p-5 rounded-2xl shadow-app space-y-4">
          <h4 className="text-xs font-black text-appTextMuted uppercase tracking-widest">Project Information</h4>
          <div className="space-y-2.5 text-xs">
            <div><strong>🎬 Category:</strong> {audition.category}</div>
            <div><strong>🎭 Role Profile:</strong> {audition.role}</div>
            <div><strong>🗣️ Language:</strong> {audition.lang}</div>
            <div><strong>💰 Pay Scale:</strong> {audition.pay}</div>
            <div><strong>📍 Shoot Location:</strong> {audition.location}</div>
            <div><strong>⌛ Submission Deadline:</strong> {audition.deadline}</div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-appCardBg border border-appBorder p-5 rounded-2xl shadow-app space-y-3">
          <h4 className="text-xs font-black text-appTextMuted uppercase tracking-widest">Role Description</h4>
          <p className="text-xs text-appTextMuted leading-relaxed">
            {audition.desc}
          </p>
        </div>

        {/* Producer Contact */}
        <div className="bg-appCardBg border border-appBorder p-5 rounded-2xl shadow-app space-y-3">
          <h4 className="text-xs font-black text-appTextMuted uppercase tracking-widest">Casting Contact</h4>
          <div className="space-y-1 text-xs">
            <div><strong>Casting Director:</strong> {audition.contactName}</div>
            <div><strong>Contact:</strong> producer@talentstage.co.in</div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-4 pt-2">
          <button 
            onClick={() => { alert("Marked as Not Interested"); onBackClick(); }}
            className="flex-1 h-12 bg-appCardBg hover:bg-appInputBg text-appText text-xs font-bold rounded-xl border border-appBorder cursor-pointer"
          >
            Not Interested
          </button>
          <button 
            disabled={hasApplied}
            onClick={onApplyClick}
            className={`flex-[1.5] h-12 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer ${
              hasApplied ? 'bg-appBorder opacity-50 cursor-not-allowed' : 'bg-primary-gradient'
            }`}
          >
            {hasApplied ? '✓ Applied' : 'Apply Now'}
          </button>
        </div>
      </div>
    </div>
  );
}
