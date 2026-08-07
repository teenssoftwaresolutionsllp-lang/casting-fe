"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

interface PostAuditionViewProps {
  onCancel: () => void;
  onSuccess: () => void;
}

export default function PostAuditionView({ onCancel, onSuccess }: PostAuditionViewProps) {
  const { postAudition } = useAppContext();
  
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Film");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [pay, setPay] = useState("");
  const [deadline, setDeadline] = useState("");
  const [lang, setLang] = useState("");
  const [desc, setDesc] = useState("");

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !role.trim() || !location.trim() || !pay.trim() || !deadline.trim() || !lang.trim() || !desc.trim()) {
      alert("Please fill in all fields before publishing.");
      return;
    }
    
    postAudition({
      title,
      category,
      role,
      location,
      pay,
      deadline,
      lang,
      desc
    });
    
    alert("Audition published successfully!");
    onSuccess();
  };

  return (
    <div className="flex-1 max-w-[580px] w-full mx-auto py-6 px-4 space-y-6 pb-20 md:pb-8">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-appBorder pb-3 select-none">
        <button 
          type="button"
          onClick={onCancel}
          className="text-xs font-bold text-appText hover:text-appTextMuted cursor-pointer"
        >
          Cancel
        </button>
        <h2 className="text-sm font-black text-appText uppercase tracking-wider">Post New Audition</h2>
        <div className="w-12"></div> {/* Spacer for balancing */}
      </div>

      <form onSubmit={handlePublish} className="bg-appCardBg border border-appBorder rounded-2xl p-6 shadow-app space-y-5">
        {/* Project Title */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-appText">Project Title</label>
          <input 
            type="text"
            required
            placeholder="e.g. Action Movie 2026"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none"
          />
        </div>

        {/* Category */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-appText">Category</label>
          <div className="flex gap-2">
            {["Film", "Ad", "Dancer", "TV"].map(cat => (
              <button
                type="button"
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-xs font-bold border transition-all cursor-pointer flex items-center justify-center ${
                  category === cat 
                    ? 'bg-primary-gradient text-white border-transparent' 
                    : 'bg-appInputBg text-appTextMuted border-appBorder hover:text-appText'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Role Seeking */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-appText">Role Seeking</label>
          <input 
            type="text"
            required
            placeholder="e.g. Hero (Male, 25-35)"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none"
          />
        </div>

        {/* Location */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-appText">Location</label>
          <input 
            type="text"
            required
            placeholder="e.g. Mumbai"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none"
          />
        </div>

        {/* Pay */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-appText">Pay</label>
          <input 
            type="text"
            required
            placeholder="e.g. ₹50,000 - ₹2,00,000"
            value={pay}
            onChange={(e) => setPay(e.target.value)}
            className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none"
          />
        </div>

        {/* Application Deadline */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-appText">Application Deadline</label>
          <input 
            type="text"
            required
            placeholder="e.g. 2026-12-15"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none"
          />
        </div>

        {/* Language Requirement */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-appText">Language Requirement</label>
          <input 
            type="text"
            required
            placeholder="e.g. Hindi"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none"
          />
        </div>

        {/* Description */}
        <div className="space-y-1">
          <label className="text-xs font-bold text-appText">Description</label>
          <textarea 
            required
            placeholder="Describe the role and requirements..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full h-28 p-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none resize-none opacity-80"
          />
        </div>

        {/* Publish Button */}
        <button 
          type="submit"
          className="w-full h-11 bg-primary-gradient text-white text-xs font-bold rounded-xl shadow-sm active:scale-98 transition-transform cursor-pointer"
        >
          Publish Audition
        </button>
      </form>
    </div>
  );
}
