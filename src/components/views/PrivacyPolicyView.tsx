"use client";

import React, { useState, useMemo } from "react";

interface PrivacyPolicyViewProps {
  onBackClick: () => void;
}

interface PolicySection {
  id: string;
  title: string;
  keywords: string[];
  content: React.ReactNode;
}

export default function PrivacyPolicyView({ onBackClick }: PrivacyPolicyViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("introduction");

  const sections: PolicySection[] = useMemo(() => [
    {
      id: "introduction",
      title: "Introduction",
      keywords: ["platform", "casting", "welcome", "agreement", "talent", "aicc", "developer", "entity"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            This Privacy Policy applies to the mobile and web application <strong>AICC – All India Casting Club</strong> (the &quot;App&quot; or the &quot;Platform&quot;), developed and operated by <strong>Teens Software Solutions</strong>, based in Hyderabad, Telangana, India (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;, or the &quot;Company&quot;).
          </p>
          <p>
            AICC is a casting network that allows casting directors to browse artist profiles and post auditions, and allows performers to register, build a profile, and apply to those auditions.
          </p>
          <p>
            We respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how Teens Software Solutions collects, uses, discloses, and safeguards your information when you use the AICC app to build your profile, showcase video self-tapes, search for castings, and apply to live auditions.
          </p>
          <p>
            By accessing or using AICC, you consent to the collection, transfer, storage, disclosure, and use of your information as described in this Privacy Policy.
          </p>
        </div>
      ),
    },
    {
      id: "info-collect",
      title: "1. Information We Collect",
      keywords: ["collect", "monologue", "video", "height", "weight", "gender", "physical", "specs", "phone", "email"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            To facilitate casting connections on AICC, Teens Software Solutions collects information that helps casting directors assess your suitability for roles. This includes:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Profile & Account Information:</strong> Full name, stage name, email address, phone number, date of birth, gender identity, and city/country of residence.
            </li>
            <li>
              <strong>Physical Specifications:</strong> Physical attributes required by casting directors such as height, weight, body type, skin tone, hair color, and eye color.
            </li>
            <li>
              <strong>Media & Portfolios:</strong> Monologue videos, performance reels, self-tapes, headshots, and website URLs.
            </li>
            <li>
              <strong>Application Data:</strong> Cover letters, audio/video uploads, experience years, and skills submitted during audition applications.
            </li>
            <li>
              <strong>Communications:</strong> Messages and attachments sent via our direct chat messaging system.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "info-use",
      title: "2. How We Use Information",
      keywords: ["use", "matching", "auditions", "recommendations", "improve", "notify"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>Teens Software Solutions uses the collected information for various purposes, including:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>To set up, manage, and verify your talent profile on AICC.</li>
            <li>To match your profile parameters (e.g., category, physical characteristics) with audition requirements.</li>
            <li>To showcase your uploaded portfolio and videos to verified casting directors.</li>
            <li>To process your audition applications and deliver callback notifications.</li>
            <li>To enable the built-in messaging features between creators.</li>
            <li>To monitor, analyze, and enhance Platform functionality and security.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "info-sharing",
      title: "3. Sharing Your Information",
      keywords: ["share", "directors", "agencies", "public", "visibility", "disclosure"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            As a casting-focused network, sharing certain parts of your information is fundamental to AICC&apos;s utility:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Casting Directors & Recruiters:</strong> When you submit an application, all profile details, physical specs, video reels, and cover letters are made visible to the casting director who posted the opportunity.
            </li>
            <li>
              <strong>Public Profile Visibility:</strong> Depending on your settings, your public handle, stage name, profile picture, bio, and main monologue video reels may be visible to other members of the Platform to encourage collaboration.
            </li>
            <li>
              <strong>Legal Compliance:</strong> We may disclose information if required to do so by law, regulation, or legal subpoena.
            </li>
          </ul>
          <p className="font-bold text-violet-500">
            Note: Teens Software Solutions does NOT sell your physical specifications, video files, or contact details to third-party advertisers.
          </p>
        </div>
      ),
    },
    {
      id: "data-control",
      title: "4. Your Controls & Choices",
      keywords: ["control", "edit", "delete", "account", "settings", "download", "export"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>We provide you with robust options to control your data:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Access & Edit:</strong> You can review and update your profile parameters, physical specifications, and media items at any time through the <em>Edit Profile</em> view.
            </li>
            <li>
              <strong>Account Deletion:</strong> You can delete your account by contacting support at the email below. Upon account deletion, your video files, physical specifications, and profile details will be permanently removed from our active databases.
            </li>
            <li>
              <strong>Notifications:</strong> You can toggle push and email alerts on or off via the <em>Settings</em> dashboard.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "data-retention",
      title: "5. Security & Retention",
      keywords: ["security", "retention", "protect", "encrypt", "store"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            Teens Software Solutions implements industry-standard administrative, technical, and physical security measures to protect your video tapes and physical specs.
          </p>
          <p>
            Your information is stored as long as your account remains active. We may retain certain anonymized application statistics for historical record-keeping and audit validation.
          </p>
        </div>
      ),
    },
    {
      id: "contact",
      title: "6. Contact Us",
      keywords: ["contact", "support", "email", "questions", "legal", "developer", "entity"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            AICC – All India Casting Club is developed and published by <strong>Teens Software Solutions</strong>. If you have any questions, concerns, or requests regarding this Privacy Policy, please reach out to our privacy team:
          </p>
          <div className="bg-appInputBg border border-appBorder rounded-2xl p-4 space-y-1.5 text-xs">
            <p><strong>App:</strong> AICC – All India Casting Club</p>
            <p><strong>Developer / Legal Entity:</strong> Teens Software Solutions</p>
            <p><strong>Email:</strong> teenssoftwaresoltionsllp@gmail.com</p>
            <p><strong>Address:</strong> Teens Software Solutions, Hyderabad, Telangana, India</p>
            <p><strong>Response Time:</strong> Typically within 48 business hours.</p>
          </div>
        </div>
      ),
    }
  ], []);

  // Filter sections based on search query
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return sections;
    const query = searchQuery.toLowerCase();
    return sections.filter(
      (sec) =>
        sec.title.toLowerCase().includes(query) ||
        sec.keywords.some((kw) => kw.includes(query))
    );
  }, [searchQuery, sections]);

  const handlePrint = () => {
    window.print();
  };

  const handleSectionClick = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="flex-1 max-w-[960px] w-full mx-auto py-6 px-4 md:px-8 space-y-6 pb-20 md:pb-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-appBorder pb-4 select-none">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackClick}
            className="text-xs font-bold text-appText hover:text-appTextMuted cursor-pointer flex items-center gap-1.5 bg-appCardBg border border-appBorder px-3 py-1.5 rounded-xl transition-all"
            aria-label="Back"
          >
            ← Back
          </button>
          <h2 className="text-sm font-black text-appText uppercase tracking-wider">Privacy Policy</h2>
        </div>
        <div className="flex items-center gap-3.5">
          <span className="text-[10px] bg-violet-500/10 text-violet-500 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            Last Updated: August 2026
          </span>
          <button
            onClick={handlePrint}
            className="text-xs font-bold text-appTextMuted hover:text-appText cursor-pointer flex items-center gap-1.5 p-1"
            title="Print Policy"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0 1 10.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0 .229-2.523a3.115 3.115 0 0 0-1.297-2.523 3.115 3.115 0 0 0-3.185 0 3.115 3.115 0 0 0-1.297 2.523L12.34 18m5.32 0H6.34m0 0h-.008a.747.747 0 0 1-.742-.748v-2.25a2.25 2.25 0 0 1 2.25-2.25h9a2.25 2.25 0 0 1 2.25 2.25v2.25a.747.747 0 0 1-.742.748H12.34" />
            </svg>
            <span className="hidden sm:inline">Print</span>
          </button>
        </div>
      </div>

      {/* Intro Text */}
      <p className="text-xs text-appTextMuted">
        This document outlines how AICC – All India Casting Club, developed by Teens Software Solutions, handles your personal portfolios, casting videos, and physical specifications transparently. Use the search or navigation tabs to find details.
      </p>

      {/* Search Bar */}
      <div className="relative">
        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-appTextMuted">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.602 10.602Z" />
          </svg>
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search policy sections (e.g., 'delete', 'monologue', 'height')..."
          className="w-full h-11 pl-10 pr-4 rounded-xl bg-appInputBg border border-appBorder text-xs text-appText focus:outline-none focus:border-violet-500 transition-colors"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-xs font-bold text-appTextMuted hover:text-appText"
          >
            Clear
          </button>
        )}
      </div>

      {/* Main Container: Sidebar + Content */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left Sidebar Table of Contents (Desktop Only) */}
        <aside className="hidden md:block col-span-1 space-y-1.5 sticky top-24 self-start">
          <h3 className="text-[10px] font-black text-appTextMuted uppercase tracking-wider px-3 mb-2">Sections</h3>
          {filteredSections.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => handleSectionClick(sec.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? "bg-violet-500/10 text-violet-500 border-l-4 border-violet-500"
                    : "text-appTextMuted hover:text-appText hover:bg-appInputBg"
                }`}
              >
                {sec.title}
              </button>
            );
          })}
        </aside>

        {/* Right Content Panel */}
        <div className="col-span-1 md:col-span-3 space-y-8 max-h-[70vh] md:max-h-none overflow-y-auto md:overflow-y-visible pr-1">
          {filteredSections.length === 0 ? (
            <div className="text-center py-10 bg-appCardBg border border-appBorder rounded-3xl p-6">
              <span className="text-3xl select-none">🔍</span>
              <p className="text-xs text-appText font-bold mt-2">No matching policy sections found</p>
              <p className="text-[11px] text-appTextMuted mt-1">Try searching for other terms like &quot;reels&quot;, &quot;profile&quot;, or &quot;security&quot;.</p>
            </div>
          ) : (
            filteredSections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="bg-appCardBg border border-appBorder rounded-2xl p-5 md:p-6 shadow-app space-y-3.5 transition-all scroll-mt-24 hover:border-violet-500/30"
              >
                <h4 className="text-xs md:text-sm font-extrabold text-appText border-b border-appBorder pb-2 uppercase tracking-wide">
                  {sec.title}
                </h4>
                {sec.content}
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
