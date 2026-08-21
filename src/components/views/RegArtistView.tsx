"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

interface RegArtistViewProps {
  onBackClick: () => void;
  onSuccess: () => void;
  onViewPrivacy?: () => void;
  onViewTerms?: () => void;
}

interface ArtistQuestion {
  id: string;
  step: number;
  stepTitle: string;
  label: string;
  type: "text" | "tel" | "email" | "url" | "date" | "textarea" | "select" | "radio" | "checkbox";
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

const ARTIST_QUESTIONS: ArtistQuestion[] = [
  // Step 1 - Basic Information
  { id: "art_fullname", step: 1, stepTitle: "Basic Info", label: "Full Name", type: "text", required: true },
  { id: "art_stage_name", step: 1, stepTitle: "Basic Info", label: "Stage Name (optional)", type: "text", required: false },
  { id: "art_mobile", step: 1, stepTitle: "Basic Info", label: "Mobile Number", type: "tel", required: true, placeholder: "e.g. +91 9876543210" },
  { id: "art_email", step: 1, stepTitle: "Basic Info", label: "Email Address (optional)", type: "email", required: false },
  { id: "art_dob", step: 1, stepTitle: "Basic Info", label: "Date of Birth", type: "date", required: true },
  { id: "art_gender", step: 1, stepTitle: "Basic Info", label: "Gender", type: "radio", required: false, options: ["Male", "Female", "Other", "Prefer not to say"] },
  { id: "art_country", step: 1, stepTitle: "Basic Info", label: "Country", type: "select", options: ["India", "United States", "United Kingdom", "Other"] },
  { id: "art_city", step: 1, stepTitle: "Basic Info", label: "City", type: "text", required: false },

  // Step 2 - Professional Profile
  { id: "art_category", step: 2, stepTitle: "Professional", label: "Category", type: "select", options: ["Actor", "Actress", "Child Artist", "Model", "Dancer", "Singer", "Influencer", "Voice Artist", "Anchor", "Theatre Artist", "Musician", "Comedian", "Other"], required: true },
  { id: "art_experience", step: 2, stepTitle: "Professional", label: "Experience", type: "radio", options: ["Fresher", "1–2 Years", "3–5 Years", "5–10 Years", "10+ Years"], required: true },
  { id: "art_skills", step: 2, stepTitle: "Professional", label: "Skills / Crafts", type: "checkbox", options: ["Screenwriting", "Casting", "Acting", "Director", "Camera Operator", "Sound Designer", "Composer", "Editor", "VFX Artist"] },
  { id: "art_languages", step: 2, stepTitle: "Professional", label: "Languages Known", type: "checkbox", options: ["English", "Hindi", "Telugu", "Tamil", "Kannada", "Malayalam", "Marathi"] },
  { id: "art_available_for", step: 2, stepTitle: "Professional", label: "Available For", type: "checkbox", options: ["Movies", "OTT", "TV Serials", "Advertisements", "Music Videos", "Theatre", "Web Series"] },

  // Step 3 - Personal & Physical Details
  { id: "art_height", step: 3, stepTitle: "Physical Specs", label: "Height (cm)", type: "select", options: Array.from({ length: 121 }, (_, i) => (100 + i).toString()) },
  { id: "art_weight", step: 3, stepTitle: "Physical Specs", label: "Weight (Kg)", type: "select", options: Array.from({ length: 121 }, (_, i) => (30 + i).toString()) },
  { id: "art_body_type", step: 3, stepTitle: "Physical Specs", label: "Body Type", type: "select", options: ["Slim", "Athletic", "Average", "Heavy", "Muscular"] },
  { id: "art_skin_tone", step: 3, stepTitle: "Physical Specs", label: "Skin Tone", type: "select", options: ["Very Fair", "Fair", "Wheatish", "Brown", "Dark"] },
  { id: "art_hair_color", step: 3, stepTitle: "Physical Specs", label: "Hair Color", type: "select", options: ["Black", "Brown", "Blonde", "Grey", "Red", "Dyed"] },
  { id: "art_eye_color", step: 3, stepTitle: "Physical Specs", label: "Eye Color", type: "select", options: ["Black", "Brown", "Blue", "Green", "Hazel", "Grey"] },

  // Step 4 - Portfolio & Experience
  { id: "art_instagram", step: 4, stepTitle: "Portfolio", label: "Instagram URL (optional)", type: "url" },
  { id: "art_website", step: 4, stepTitle: "Portfolio", label: "Personal Website (optional)", type: "url" },
  { id: "art_bio", step: 4, stepTitle: "Portfolio", label: "Bio / About Me (max 500 chars)", type: "textarea", required: false },

  // Step 5 - Review & Complete
  { id: "art_accept_tc", step: 5, stepTitle: "Review & Submit", label: "Accept Terms & Conditions", type: "radio", options: ["I accept"], required: true },
  { id: "art_accept_privacy", step: 5, stepTitle: "Review & Submit", label: "Accept Privacy Policy", type: "radio", options: ["I accept"], required: true }
];

export default function RegArtistView({ onBackClick, onSuccess, onViewPrivacy, onViewTerms }: RegArtistViewProps) {
  const { ownProfile, setOwnProfile, login } = useAppContext();
  const [wizardArtStep, setWizardArtStep] = useState(1);
  const [wizardArtAnswers, setWizardArtAnswers] = useState<Record<string, any>>({});

  const handleArtistNext = () => {
    if (wizardArtStep === 5) {
      const updated = {
        ...ownProfile,
        name: wizardArtAnswers.art_fullname || wizardArtAnswers.art_stage_name || ownProfile.name,
        category: wizardArtAnswers.art_category || "Actor",
        bio: wizardArtAnswers.art_bio || "Professional stage creative talent roster.",
        location: wizardArtAnswers.art_city || ownProfile.location,
        instagram: wizardArtAnswers.art_instagram || ownProfile.instagram,
        website: wizardArtAnswers.art_website || ownProfile.website
      };
      setOwnProfile(updated);
      login();
      onSuccess();
    } else {
      setWizardArtStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (wizardArtStep === 1) {
      onBackClick();
    } else {
      setWizardArtStep(prev => prev - 1);
    }
  };

  const activeQuestions = ARTIST_QUESTIONS.filter(q => q.step === wizardArtStep);
  const activeTitle = activeQuestions[0]?.stepTitle || "";

  return (
    <div className="flex-1 flex items-center justify-center min-h-screen px-4 bg-appBg py-10">
      <div className="max-w-[460px] w-full space-y-6 animate-fadeIn">
        {/* Progress bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-baseline text-xs font-bold">
            <span className="text-orange-400 font-extrabold uppercase tracking-wide">Step {wizardArtStep}: {activeTitle}</span>
            <span className="text-appTextMuted">{wizardArtStep * 20}% Complete</span>
          </div>
          <div className="progress-track">
            <div 
              className="progress-bar bg-gradient-to-r from-orange-400 to-rose-500" 
              style={{ width: `${wizardArtStep * 20}%` }}
            ></div>
          </div>
        </div>

        {/* Questions Stack for active step */}
        <div className="wizard-card max-h-[60vh] overflow-y-auto pr-1">
          <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest">Part {wizardArtStep} of 5</span>
          
          <div className="space-y-4 pt-3">
            {activeQuestions.map((q) => {
              const existing = wizardArtAnswers[q.id];
              return (
                <div key={q.id} className="space-y-1.5">
                  <label className="text-xs font-bold text-appText">
                    {q.id === "art_accept_tc" ? (
                      <>
                        Accept{" "}
                        <button
                          type="button"
                          onClick={onViewTerms}
                          className="text-violet-500 hover:underline font-bold focus:outline-none"
                        >
                          Terms & Conditions
                        </button>
                      </>
                    ) : q.id === "art_accept_privacy" ? (
                      <>
                        Accept{" "}
                        <button
                          type="button"
                          onClick={onViewPrivacy}
                          className="text-violet-500 hover:underline font-bold focus:outline-none"
                        >
                          Privacy Policy
                        </button>
                      </>
                    ) : (
                      <>{q.label}{q.required ? ' *' : ''}</>
                    )}
                  </label>
                  
                  {/* Text, Tel, Email, URL, Date inputs */}
                  {(q.type === "text" || q.type === "tel" || q.type === "email" || q.type === "url" || q.type === "date") && (
                    <input 
                      type={q.type}
                      value={existing || ""}
                      onChange={(e) => setWizardArtAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                      className="w-full h-11 px-4 rounded-xl bg-appInputBg border border-appBorder text-xs text-appText focus:outline-none focus:border-violet-500 transition-colors"
                      placeholder={q.placeholder || ""}
                    />
                  )}

                  {/* Textarea */}
                  {q.type === "textarea" && (
                    <textarea 
                      value={existing || ""}
                      onChange={(e) => setWizardArtAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                      className="w-full h-24 px-4 py-3 rounded-xl bg-appInputBg border border-appBorder text-xs text-appText focus:outline-none focus:border-violet-500 transition-colors resize-none"
                      placeholder={q.placeholder || ""}
                    />
                  )}

                  {/* Select dropdown */}
                  {q.type === "select" && q.options && (
                    <select
                      value={existing || ""}
                      onChange={(e) => setWizardArtAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                      className="w-full h-11 px-4 rounded-xl bg-appInputBg border border-appBorder text-xs text-appText focus:outline-none focus:border-violet-500 transition-colors"
                    >
                      <option value="">Choose an option...</option>
                      {q.options.map((opt, idx) => (
                        <option key={idx} value={opt}>{opt}</option>
                      ))}
                    </select>
                  )}

                  {/* Radio box */}
                  {q.type === "radio" && q.options && (
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {q.options.map((opt, idx) => (
                        <label key={idx} className="flex items-center gap-2 border border-appBorder bg-appInputBg rounded-xl px-3.5 py-2.5 cursor-pointer hover:border-violet-500">
                          <input 
                            type="radio"
                            name={q.id}
                            value={opt}
                            checked={existing === opt}
                            onChange={(e) => setWizardArtAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                            className="text-violet-500 focus:ring-0"
                          />
                          <span className="text-xs font-semibold text-appText">{opt}</span>
                        </label>
                      ))}
                    </div>
                  )}

                  {/* Checkbox multi-select */}
                  {q.type === "checkbox" && q.options && (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {q.options.map((opt, idx) => {
                        const list = existing || [];
                        const isChecked = list.includes(opt);
                        return (
                          <label key={idx} className="flex items-center gap-2 border border-appBorder bg-appInputBg rounded-xl px-3 py-2 cursor-pointer hover:border-violet-500">
                            <input 
                              type="checkbox"
                              checked={isChecked}
                              onChange={(e) => {
                                const nextList = e.target.checked 
                                  ? [...list, opt] 
                                  : list.filter((item: string) => item !== opt);
                                setWizardArtAnswers(prev => ({ ...prev, [q.id]: nextList }));
                              }}
                              className="text-violet-500 focus:ring-0 rounded"
                            />
                            <span className="text-xs font-semibold text-appText truncate">{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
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
            onClick={handleArtistNext}
            className="flex-1 h-12 bg-primary-gradient text-white rounded-xl font-bold text-xs shadow-md active:scale-95 transition-transform"
          >
            {wizardArtStep === 5 ? "Submit Details ✓" : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
