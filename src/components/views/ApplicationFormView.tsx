"use client";

import React, { useState, FormEvent } from "react";
import { useAppContext } from "@/context/AppContext";

interface ApplicationFormViewProps {
  auditionId: string;
  onBackClick: () => void;
  onSuccess: () => void;
}

export default function ApplicationFormView({
  auditionId,
  onBackClick,
  onSuccess
}: ApplicationFormViewProps) {
  const { auditions, ownProfile, submitApplication } = useAppContext();
  const audition = auditions.find(a => a.id === auditionId);

  const [applyCoverLetter, setApplyCoverLetter] = useState("");
  const [applyIdAttached, setApplyIdAttached] = useState(false);
  const [applyAgree, setApplyAgree] = useState(false);

  if (!audition) return null;

  const isFormValid = applyCoverLetter.trim().length >= 20 && applyIdAttached && applyAgree;

  const handleApplySubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    submitApplication(auditionId, applyCoverLetter);
    // Reset Form
    setApplyCoverLetter("");
    setApplyIdAttached(false);
    setApplyAgree(false);
    onSuccess();
  };

  return (
    <div className="flex-1 max-w-[600px] w-full mx-auto py-6 px-4 space-y-6 pb-20 md:pb-8">
      <div className="flex items-center gap-3">
        <button 
          type="button"
          onClick={onBackClick} 
          className="p-2 border border-appBorder rounded-full bg-appCardBg hover:bg-appInputBg text-appText font-bold text-xs"
          aria-label="Back to audition details"
        >
          ←
        </button>
        <div>
          <h2 className="text-lg font-black text-appText">Submit Application</h2>
          <p className="text-xs text-appTextMuted">{audition.title} • {audition.role}</p>
        </div>
      </div>

      <form onSubmit={handleApplySubmit} className="bg-appCardBg border border-appBorder rounded-2xl p-6 shadow-app space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-appTextMuted uppercase tracking-wider">Your Name</label>
            <input type="text" disabled value={ownProfile.name || ""} className="w-full h-11 px-3 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText opacity-60" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-appTextMuted uppercase tracking-wider">Profile Category</label>
            <input type="text" disabled value={ownProfile.category || ""} className="w-full h-11 px-3 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText opacity-60" />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-appText">Cover Letter (Minimum 20 characters) *</label>
          <textarea 
            value={applyCoverLetter}
            onChange={(e) => setApplyCoverLetter(e.target.value)}
            placeholder="Pitch why you are the perfect candidate for this role..."
            className="w-full h-28 px-4 py-3 rounded-xl bg-appInputBg border border-appBorder text-xs text-appText focus:outline-none focus:border-violet-500 resize-none"
          />
          {applyCoverLetter.trim().length > 0 && applyCoverLetter.trim().length < 20 && (
            <span className="text-[10px] text-error font-semibold">Cover letter is too short (Minimum 20 characters required).</span>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-appText">Upload Audition Reel</label>
          <input type="file" className="w-full text-xs text-appTextMuted file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-violet-500/10 file:text-violet-500 hover:file:bg-violet-500/20 border border-appBorder rounded-xl p-2 bg-appInputBg cursor-pointer" />
          <span className="text-[10px] text-appTextMuted block">Link or upload audition tape. Max size 100MB.</span>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-appText">Upload Govt ID (Required) *</label>
          <input 
            type="file" 
            onChange={(e) => setApplyIdAttached(e.target.files ? e.target.files.length > 0 : false)}
            className="w-full text-xs text-appTextMuted file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-violet-500/10 file:text-violet-500 hover:file:bg-violet-500/20 border border-appBorder rounded-xl p-2 bg-appInputBg cursor-pointer" 
          />
          <span className="text-[10px] text-appTextMuted block">Standard passport, Driver&apos;s License or PAN card proof.</span>
        </div>

        <div className="flex gap-2.5 items-start pt-2">
          <input 
            type="checkbox" 
            id="agree-cb" 
            checked={applyAgree} 
            onChange={(e) => setApplyAgree(e.target.checked)}
            className="text-violet-500 focus:ring-0 rounded mt-1 cursor-pointer"
          />
          <label htmlFor="agree-cb" className="text-[11px] text-appTextMuted leading-relaxed cursor-pointer">
            I authorize this casting house to view my profiles and verify my professional portfolios.
          </label>
        </div>

        <button
          type="submit"
          disabled={!isFormValid}
          className={`w-full h-12 text-white font-bold text-xs rounded-xl shadow-md active:scale-[0.98] transition-transform cursor-pointer ${
            isFormValid ? 'bg-primary-gradient' : 'bg-appBorder opacity-50 cursor-not-allowed'
          }`}
        >
          SUBMIT APPLICATION
        </button>
      </form>
    </div>
  );
}
