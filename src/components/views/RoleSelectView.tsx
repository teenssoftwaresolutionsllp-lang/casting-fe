"use client";

import React from "react";

interface RoleSelectViewProps {
  onSelectAudience: () => void;
  onSelectArtist: () => void;
  onBack: () => void;
}

export default function RoleSelectView({ onSelectAudience, onSelectArtist, onBack }: RoleSelectViewProps) {
  return (
    <div className="flex-1 flex items-center justify-center min-h-screen px-4 bg-appBg">
      <div className="max-w-[420px] w-full bg-appCardBg border border-appBorder rounded-3xl p-8 shadow-app space-y-6 animate-fadeIn">
        <div className="text-center space-y-1">
          <h3 className="text-xl font-black text-appText">Choose Your Role</h3>
          <p className="text-xs text-appTextMuted">Select the type of account that matches your goal.</p>
        </div>

        <div className="space-y-4">
          {/* Audience box */}
          <div 
            onClick={onSelectAudience}
            className="border-2 border-appBorder hover:border-violet-500 bg-appInputBg rounded-2xl p-5 cursor-pointer transition-all duration-200"
          >
            <div className="text-4xl mb-2">👀</div>
            <h4 className="font-bold text-sm text-appText uppercase tracking-wider mb-1">I&apos;m an Audience</h4>
            <p className="text-xs text-appTextMuted leading-relaxed">
              Browse and discover outstanding talent. Network. Find potential creative collaborators.
            </p>
          </div>

          {/* Artist box */}
          <div 
            onClick={onSelectArtist}
            className="border-2 border-appBorder hover:border-orange-400 bg-appInputBg rounded-2xl p-5 cursor-pointer transition-all duration-200"
          >
            <div className="text-4xl mb-2">🌟</div>
            <h4 className="font-bold text-sm text-appText uppercase tracking-wider mb-1">I&apos;m an Artist</h4>
            <p className="text-xs text-appTextMuted leading-relaxed">
              Showcase your video portfolio, apply to live casting auditions, and earn industry opportunities.
            </p>
          </div>
        </div>

        <button 
          onClick={onBack}
          className="w-full h-11 border border-appBorder rounded-xl text-xs font-bold text-appTextMuted hover:bg-appInputBg transition-colors"
        >
          Back
        </button>
      </div>
    </div>
  );
}
