"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

interface RegAudienceViewProps {
  onBackClick: () => void;
  onSuccess: () => void;
}

const AUDIENCE_QUESTIONS = [
  { id: "aud_q1", label: "What is your Full Name?", type: "text", placeholder: "e.g. Jane Austen" },
  { id: "aud_q2", label: "What is your Email Address?", type: "email", placeholder: "e.g. jane@example.com" },
  { id: "aud_q3", label: "What is your Phone Number?", type: "tel", placeholder: "e.g. +91 9876543210" },
  { id: "aud_q4", label: "Select your Gender identity", type: "radio", options: ["Male", "Female", "Prefer not to disclose"] }
];

export default function RegAudienceView({ onBackClick, onSuccess }: RegAudienceViewProps) {
  const { ownProfile, setOwnProfile, login } = useAppContext();
  const [wizardAudStep, setWizardAudStep] = useState(0);
  const [wizardAudAnswers, setWizardAudAnswers] = useState<Record<string, string>>({});

  const handleAudienceNext = () => {
    if (wizardAudStep === AUDIENCE_QUESTIONS.length - 1) {
      const updated = {
        ...ownProfile,
        name: wizardAudAnswers.aud_q1 || ownProfile.name,
        category: "Audience",
        bio: "Creative audience explorer and brand networker."
      };
      setOwnProfile(updated);
      login();
      onSuccess();
    } else {
      setWizardAudStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (wizardAudStep === 0) {
      onBackClick();
    } else {
      setWizardAudStep(prev => prev - 1);
    }
  };

  const activeQuestion = AUDIENCE_QUESTIONS[wizardAudStep];

  return (
    <div className="flex-1 flex items-center justify-center min-h-screen px-4 bg-appBg">
      <div className="max-w-[420px] w-full space-y-6 animate-fadeIn">
        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-baseline text-xs font-bold">
            <span className="text-violet-500">Audience Sign Up</span>
            <span className="text-appTextMuted">Step {wizardAudStep + 1} of {AUDIENCE_QUESTIONS.length}</span>
          </div>
          <div className="progress-track">
            <div 
              className="progress-bar" 
              style={{ width: `${((wizardAudStep + 1) / AUDIENCE_QUESTIONS.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Wizard card */}
        <div className="wizard-card">
          <span className="text-[10px] font-black text-violet-500 uppercase tracking-widest">Question {wizardAudStep + 1}</span>
          <h3 className="font-extrabold text-lg text-appText mt-1">
            {activeQuestion.label}
          </h3>
          
          <div className="pt-4">
            {activeQuestion.type === "radio" && activeQuestion.options ? (
              <div className="space-y-2.5">
                {activeQuestion.options.map((opt, idx) => (
                  <label 
                    key={idx}
                    className="flex items-center gap-3 p-4 rounded-xl bg-appInputBg border border-appBorder cursor-pointer hover:border-violet-500 transition-colors"
                  >
                    <input 
                      type="radio" 
                      name={activeQuestion.id}
                      value={opt}
                      checked={wizardAudAnswers[activeQuestion.id] === opt}
                      onChange={(e) => setWizardAudAnswers(prev => ({ ...prev, [activeQuestion.id]: e.target.value }))}
                      className="text-violet-500 focus:ring-0 focus:ring-offset-0" 
                    />
                    <span className="text-xs text-appText font-bold">{opt}</span>
                  </label>
                ))}
              </div>
            ) : (
              <input 
                type={activeQuestion.type}
                placeholder={activeQuestion.placeholder}
                value={wizardAudAnswers[activeQuestion.id] || ""}
                onChange={(e) => setWizardAudAnswers(prev => ({ ...prev, [activeQuestion.id]: e.target.value }))}
                className="w-full h-12 px-4 rounded-xl bg-appInputBg border border-appBorder text-sm text-appText focus:outline-none focus:border-violet-500 transition-colors"
              />
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="flex justify-between gap-3">
          <button 
            onClick={handleBack}
            className="flex-1 h-12 bg-appCardBg border border-appBorder rounded-xl font-bold text-xs hover:bg-appInputBg transition-colors"
          >
            Back
          </button>
          <button 
            onClick={handleAudienceNext}
            className="flex-1 h-12 bg-primary-gradient text-white rounded-xl font-bold text-xs shadow-md active:scale-95 transition-transform"
          >
            {wizardAudStep === AUDIENCE_QUESTIONS.length - 1 ? "Finish ✓" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
