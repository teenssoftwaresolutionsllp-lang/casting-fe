"use client";

import React, { useState } from "react";
import { useAppContext } from "@/context/AppContext";

interface EditProfileViewProps {
  onBackClick: () => void;
  onSuccess: () => void;
}

export default function EditProfileView({ onBackClick, onSuccess }: EditProfileViewProps) {
  const { ownProfile, setOwnProfile } = useAppContext();

  const [editProfileForm, setEditProfileForm] = useState({
    name: ownProfile.name || "",
    category: ownProfile.category || "Actor",
    bio: ownProfile.bio || "",
    location: ownProfile.location || "",
    instagram: ownProfile.instagram || "",
    website: ownProfile.website || "",
    pic: ownProfile.pic || ""
  });


  const handleSaveProfile = () => {
    setOwnProfile(editProfileForm);
    alert("Profile saved successfully!");
    onSuccess();
  };

  return (
    <div className="flex-1 max-w-[580px] w-full mx-auto py-6 px-4 space-y-6 pb-20 md:pb-8">
      <div className="flex items-center gap-3 select-none">
        <button 
          onClick={onBackClick} 
          className="p-2 border border-appBorder rounded-full bg-appCardBg hover:bg-appInputBg text-appText font-bold text-xs"
          aria-label="Back to profile"
        >
          ←
        </button>
        <div>
          <h2 className="text-lg font-black text-appText">Edit Profile</h2>
          <p className="text-xs text-appTextMuted">Modify details and professional bio</p>
        </div>
      </div>

      <div className="bg-appCardBg border border-appBorder rounded-2xl p-6 shadow-app space-y-5">
        {/* Photo preview upload */}
        <div className="flex flex-col items-center gap-2 py-2">
          <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-appBorder">
            <img src={editProfileForm.pic || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"} className="w-full h-full object-cover" alt="Preview avatar" />
          </div>
          <button 
            type="button" 
            onClick={() => alert("Photo upload feature simulated!")}
            className="text-[10px] text-violet-500 font-extrabold hover:underline"
          >
            Change Profile Photo
          </button>
        </div>

        {/* Form fields */}
        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-appText">Full Name</label>
            <input 
              type="text" 
              value={editProfileForm.name}
              onChange={(e) => setEditProfileForm(prev => ({ ...prev, name: e.target.value }))}
              className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-appText">Category</label>
            <select
              value={editProfileForm.category}
              onChange={(e) => setEditProfileForm(prev => ({ ...prev, category: e.target.value }))}
              className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none focus:border-violet-500"
            >
              <option value="Actor">Actor</option>
              <option value="Model">Model</option>
              <option value="Dancer">Dancer</option>
              <option value="Singer">Singer</option>
              <option value="Voice Over">Voice Over Artist</option>
            </select>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-baseline">
              <label className="text-xs font-bold text-appText">Bio (Max 500 characters)</label>
              <span className="text-[10px] text-appTextMuted font-bold">{editProfileForm.bio?.length || 0}/500</span>
            </div>
            <textarea 
              value={editProfileForm.bio}
              maxLength={500}
              onChange={(e) => setEditProfileForm(prev => ({ ...prev, bio: e.target.value }))}
              className="w-full h-24 px-4 py-3 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none focus:border-violet-500 resize-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-appText">Location (City)</label>
            <input 
              type="text" 
              value={editProfileForm.location}
              onChange={(e) => setEditProfileForm(prev => ({ ...prev, location: e.target.value }))}
              className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-appText">Instagram Link</label>
            <input 
              type="text" 
              value={editProfileForm.instagram}
              onChange={(e) => setEditProfileForm(prev => ({ ...prev, instagram: e.target.value }))}
              className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none focus:border-violet-500"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-appText">Personal Website</label>
            <input 
              type="text" 
              value={editProfileForm.website}
              onChange={(e) => setEditProfileForm(prev => ({ ...prev, website: e.target.value }))}
              className="w-full h-11 px-4 bg-appInputBg border border-appBorder rounded-xl text-xs text-appText focus:outline-none focus:border-violet-500"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button 
            type="button"
            onClick={onBackClick}
            className="flex-1 h-11 bg-appDarkBg text-appText font-bold text-xs rounded-xl border border-appBorder active:scale-95 transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button 
            type="button"
            onClick={handleSaveProfile}
            className="flex-1 h-11 bg-primary-gradient text-white font-bold text-xs rounded-xl shadow-md active:scale-95 transition-all cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
