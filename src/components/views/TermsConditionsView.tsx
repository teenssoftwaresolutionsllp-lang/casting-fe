"use client";

import React, { useState, useMemo } from "react";

interface TermsConditionsViewProps {
  onBackClick: () => void;
}

interface TermsSection {
  id: string;
  title: string;
  keywords: string[];
  content: React.ReactNode;
}

export default function TermsConditionsView({ onBackClick }: TermsConditionsViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("agreement");

  const sections: TermsSection[] = useMemo(() => [
    {
      id: "agreement",
      title: "Agreement to Terms",
      keywords: ["agree", "terms", "accept", "age", "minor", "child"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            These Terms & Conditions (the &quot;Terms&quot;) govern your access to and use of <strong>Talent Casting</strong> (the &quot;Platform&quot;). By creating an account or using our Platform, you agree to be bound by these Terms.
          </p>
          <p>
            <strong>Eligibility:</strong> You must be at least 18 years of age to register independently. If you are registering as a Child Artist (under 18), your account creation and submissions must be supervised and accepted by a parent or legal guardian who agrees to these Terms on your behalf.
          </p>
        </div>
      ),
    },
    {
      id: "accounts",
      title: "1. Account Registration & Security",
      keywords: ["account", "security", "credentials", "password", "accurate", "truthful"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>To access certain features, including applying for auditions, you must register for an account:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>You agree to provide accurate, current, and complete details, including physical measurements (height, weight) and experience.</li>
            <li>You are solely responsible for maintaining the confidentiality of your credentials (email, password).</li>
            <li>You must notify us immediately of any unauthorized use or security breach of your account.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "content-license",
      title: "2. User Content & Video Licensing",
      keywords: ["content", "video", "monologue", "reel", "license", "copyright", "ownership"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            Our Platform allows you to upload video self-tapes, monologues, photos, and links (&quot;User Content&quot;). You retain full ownership rights in your User Content.
          </p>
          <p>
            <strong>License Grant:</strong> By uploading User Content, you grant Talent Casting a worldwide, non-exclusive, royalty-free, sublicensable license to host, store, stream, copy, distribute, crop, and display your videos and portfolio to casting directors, agencies, and other registered users to facilitate audition reviews and matchmaking.
          </p>
          <p>
            <strong>Copyright:</strong> You represent that you own or have obtained all necessary licenses, rights, and consents to upload and distribute the videos, including the rights to any background audio or music in your tapes.
          </p>
        </div>
      ),
    },
    {
      id: "audition-disclaimer",
      title: "3. Auditions & Casting Calls Disclaimer",
      keywords: ["auditions", "casting", "hired", "agency", "guarantee", "employment", "safety"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            Talent Casting acts as a technology intermediary connecting creators and casting agencies.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>No Agency Relationship:</strong> We are not a talent agency, employer, or casting director. We do not represent you, manage you, or negotiate casting contracts on your behalf.
            </li>
            <li>
              <strong>No Guarantee of Callback:</strong> Submitting an audition application does not guarantee a callback, screening, shortlist, or eventual hire.
            </li>
            <li>
              <strong>Verification & Safety:</strong> We do not conduct complete background checks on casting directors or agencies. You are solely responsible for verifying the legitimacy, credentials, and safety of any agency, audition venue, or production contract before attending in-person screenings.
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "prohibited",
      title: "4. Prohibited Conduct",
      keywords: ["prohibited", "conduct", "scraping", "harassment", "copyright", "spam", "abuse"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>When using the Platform, you agree not to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Scrape, extract, or harvest user profiles, physical specifications, contact details, or video self-tapes using automated scripts or scrapers.</li>
            <li>Impersonate any person, artist, casting director, or celebrity.</li>
            <li>Upload offensive, obscene, defamatory, or abusive media materials.</li>
            <li>Spam casting directors or send unsolicited advertising via the Platform&apos;s messaging system.</li>
            <li>Use the Platform to organize or recruit for fraudulent, illegal, or unsafe activities.</li>
          </ul>
        </div>
      ),
    },
    {
      id: "disclaimers",
      title: "5. Limitation of Liability & Disclaimers",
      keywords: ["liability", "disclaimer", "as-is", "damages", "warranties", "disputes"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            THE PLATFORM IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS without warranties of any kind, whether express or implied.
          </p>
          <p>
            In no event shall Talent Casting, its founders, or directors be liable for any direct, indirect, incidental, or consequential damages resulting from (i) your use of the Platform; (ii) any physical or professional disputes arising out of contracts signed with casting directors; or (iii) any behavior, safety hazards, or harassment experienced at casting calls posted by third-party recruiters.
          </p>
        </div>
      ),
    },
    {
      id: "termination",
      title: "6. Account Termination",
      keywords: ["termination", "suspend", "delete", "violation"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            We reserve the right, in our sole discretion and without prior warning, to suspend or terminate your account and restrict your access to the Platform if we believe you have violated these Terms, uploaded infringing copyright material, or engaged in abusive conduct towards recruiters or other creators.
          </p>
        </div>
      ),
    },
    {
      id: "governing-law",
      title: "7. Governing Law & Dispute Resolution",
      keywords: ["law", "governing", "court", "disputes", "jurisdiction"],
      content: (
        <div className="space-y-4 text-xs md:text-sm leading-relaxed text-appText">
          <p>
            These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles.
          </p>
          <p>
            Any legal actions, suits, or arbitrations arising from or related to the Platform must be filed exclusively in the courts located in Mumbai, MH, India, and you consent to the personal jurisdiction of such courts.
          </p>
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
          <h2 className="text-sm font-black text-appText uppercase tracking-wider">Terms & Conditions</h2>
        </div>
        <div className="flex items-center gap-3.5">
          <span className="text-[10px] bg-violet-500/10 text-violet-500 font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
            Last Updated: August 2026
          </span>
          <button
            onClick={handlePrint}
            className="text-xs font-bold text-appTextMuted hover:text-appText cursor-pointer flex items-center gap-1.5 p-1"
            title="Print Terms"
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
        Please read these Terms & Conditions carefully before creating an account or applying to audition casting listings.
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
          placeholder="Search terms sections (e.g., 'license', 'minor', 'scraping')..."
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
              <p className="text-xs text-appText font-bold mt-2">No matching terms sections found</p>
              <p className="text-[11px] text-appTextMuted mt-1">Try searching for other terms like &quot;rules&quot;, &quot;liability&quot;, or &quot;governing&quot;.</p>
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
