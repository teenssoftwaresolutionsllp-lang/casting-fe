/* eslint-disable react-hooks/set-state-in-effect */
"use client";


import React, { useState, useEffect } from "react";
import { useAppContext } from "@/context/AppContext";
import Navigation from "@/components/Navigation";
import CommentsDrawer from "@/components/CommentsDrawer";

// Import modular view components
import SplashView from "@/components/views/SplashView";
import LoginView from "@/components/views/LoginView";
import RoleSelectView from "@/components/views/RoleSelectView";
import RegAudienceView from "@/components/views/RegAudienceView";
import RegArtistView from "@/components/views/RegArtistView";
import HomeView from "@/components/views/HomeView";
import ExploreView from "@/components/views/ExploreView";
import AuditionsView from "@/components/views/AuditionsView";
import AuditionDetailView from "@/components/views/AuditionDetailView";
import ApplicationFormView from "@/components/views/ApplicationFormView";
import MyApplicationsView from "@/components/views/MyApplicationsView";
import MessagesView from "@/components/views/MessagesView";
import NotificationsView from "@/components/views/NotificationsView";
import ProfileView from "@/components/views/ProfileView";
import OtherProfileView from "@/components/views/OtherProfileView";
import EditProfileView from "@/components/views/EditProfileView";
import SettingsView from "@/components/views/SettingsView";
import PostAuditionView from "@/components/views/PostAuditionView";
import { useRouter } from "next/navigation";


export default function Home() {
  const {
    isHydrated,
    isLoggedIn,
    markAllNotificationsRead
  } = useAppContext();

  const router = useRouter();

  // Layout & Navigation State
  const [view, setView] = useState("splash"); 
  // splash, login, roleSelect, regAudience, regArtist, home, explore, auditions, messages, notifications, profile, settings, otherProfile, auditionDetail, applicationForm, myApplications, editProfile
  
  const [activeCommentsVideoId, setActiveCommentsVideoId] = useState<string | null>(null);
  const [selectedAuditionId, setSelectedAuditionId] = useState<string | null>(null);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const [selectedCreatorId, setSelectedCreatorId] = useState<string | null>(null);

  // Sync state once context hydrates
  useEffect(() => {
    console.log("Hydration Sync Run - isHydrated:", isHydrated, "isLoggedIn:", isLoggedIn, "currentView:", view);
    if (isHydrated) {
      const lastView = localStorage.getItem("last_casting_view");
      console.log("Retrieved lastView from localStorage:", lastView);
      if (lastView) {
        if (view !== lastView) {
          console.log("Restoring view to:", lastView);
          setView(lastView);
        } else {
          console.log("View is already restored, removing last_casting_view");
          localStorage.removeItem("last_casting_view");
        }
      } else if (view === "splash") {
        if (isLoggedIn) {
          console.log("No lastView found, view is splash, resetting to: home");
          setView("home");
        } else {
          console.log("No lastView found, view is splash, resetting to: splash");
          setView("splash");
        }
      } else {
        console.log("No lastView found, view is already active:", view);
      }
    }
  }, [isHydrated, isLoggedIn, view]);

  // Handle Mark read of notifications when view changes
  useEffect(() => {
    if (view === "notifications") {
      markAllNotificationsRead();
    }
  }, [view, markAllNotificationsRead]);

  if (!isHydrated) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <div className="text-4xl animate-bounce mb-2">🎬</div>
          <div className="text-sm font-semibold tracking-widest text-violet-500">HYDRATING MOCK DATABASE...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-appBg text-appText antialiased">
      {/* Dynamic Left sidebar for Desktop, bottom bar for mobile */}
      {isLoggedIn && (
        <Navigation currentView={view} setView={setView} />
      )}

      {/* Primary container */}
      <main className={`flex-1 flex flex-col min-h-screen transition-all ${isLoggedIn ? 'md:pl-[240px] xl:pl-[280px]' : ''}`}>
        
        {!isLoggedIn ? (
          <>
            {view === "splash" && (
              <SplashView 
                onSignUp={() => setView("roleSelect")} 
                onLogIn={() => setView("login")} 
                onViewPrivacy={() => { 
                  console.log("Navigating from splash to privacy, saving last view: splash");
                  localStorage.setItem("last_casting_view", "splash"); 
                  router.push("/privacy"); 
                }}
                onViewTerms={() => { 
                  console.log("Navigating from splash to terms, saving last view: splash");
                  localStorage.setItem("last_casting_view", "splash"); 
                  router.push("/terms"); 
                }}
              />
            )}
            {view === "login" && (
              <LoginView 
                onSuccess={() => setView("home")} 
                onSignUpClick={() => setView("roleSelect")} 
                onViewPrivacy={() => { 
                  console.log("Navigating from login to privacy, saving last view: login");
                  localStorage.setItem("last_casting_view", "login"); 
                  router.push("/privacy"); 
                }}
                onViewTerms={() => { 
                  console.log("Navigating from login to terms, saving last view: login");
                  localStorage.setItem("last_casting_view", "login"); 
                  router.push("/terms"); 
                }}
              />
            )}
            {view === "roleSelect" && (
              <RoleSelectView 
                onSelectAudience={() => setView("regAudience")}
                onSelectArtist={() => setView("regArtist")}
                onBack={() => setView("splash")}
              />
            )}
            {view === "regAudience" && (
              <RegAudienceView 
                onBackClick={() => setView("roleSelect")} 
                onSuccess={() => setView("home")} 
              />
            )}
            {view === "regArtist" && (
              <RegArtistView 
                onBackClick={() => setView("roleSelect")} 
                onSuccess={() => setView("home")} 
                onViewPrivacy={() => window.open("/privacy", "_blank")}
                onViewTerms={() => window.open("/terms", "_blank")}
              />
            )}
          </>
        ) : (
          <>
            {view === "home" && (
              <HomeView 
                onViewCreator={(id) => { setSelectedCreatorId(id); setView("otherProfile"); }}
                onOpenComments={(id) => setActiveCommentsVideoId(id)}
                onNavigate={(v) => setView(v)}
                onSelectCreator={(id) => { setSelectedCreatorId(id); setView("otherProfile"); }}
                onSelectAudition={(id) => { setSelectedAuditionId(id); setView("auditionDetail"); }}
              />
            )}
            {view === "explore" && (
              <ExploreView 
                onSelectCreator={(id) => { setSelectedCreatorId(id); setView("otherProfile"); }} 
              />
            )}
            {view === "auditions" && (
              <AuditionsView 
                onPostClick={() => setView("postAudition")}
                onSelectAudition={(id) => { setSelectedAuditionId(id); setView("auditionDetail"); }}
                onApplyAudition={(id) => { setSelectedAuditionId(id); setView("applicationForm"); }}
              />
            )}
            {view === "postAudition" && (
              <PostAuditionView 
                onCancel={() => setView("auditions")}
                onSuccess={() => setView("auditions")}
              />
            )}
            {view === "auditionDetail" && selectedAuditionId && (
              <AuditionDetailView 
                auditionId={selectedAuditionId}
                onBackClick={() => setView("auditions")}
                onApplyClick={() => setView("applicationForm")}
              />
            )}
            {view === "applicationForm" && selectedAuditionId && (
              <ApplicationFormView 
                auditionId={selectedAuditionId}
                onBackClick={() => setView("auditionDetail")}
                onSuccess={() => setView("myApplications")}
              />
            )}
            {view === "myApplications" && (
              <MyApplicationsView 
                onBackClick={() => setView("settings")} 
              />
            )}
            {view === "messages" && (
              <MessagesView 
                selectedChatId={selectedChatId}
                setSelectedChatId={setSelectedChatId}
                onViewCreator={(id) => { setSelectedCreatorId(id); setView("otherProfile"); }}
              />
            )}
            {view === "notifications" && (
              <NotificationsView onBackClick={() => setView("settings")} />
            )}
            {view === "profile" && (
              <ProfileView 
                onEditProfileClick={() => setView("editProfile")}
                onOpenComments={(id) => setActiveCommentsVideoId(id)}
              />
            )}
            {view === "otherProfile" && selectedCreatorId && (
              <OtherProfileView 
                creatorId={selectedCreatorId}
                onBackClick={() => setView("home")}
                onMessageClick={(cid) => { setSelectedChatId(cid); setView("messages"); }}
                onOpenComments={(id) => setActiveCommentsVideoId(id)}
              />
            )}
            {view === "editProfile" && (
              <EditProfileView 
                onBackClick={() => setView("profile")} 
                onSuccess={() => setView("profile")} 
              />
            )}
            {view === "settings" && (
              <SettingsView 
                onBackClick={() => setView("home")}
                onMyApplicationsClick={() => setView("myApplications")}
                onNotificationsClick={() => setView("notifications")}
                onLogoutSuccess={() => setView("splash")} 
                onPrivacyClick={() => { 
                  console.log("Navigating from settings to privacy, saving last view: settings");
                  localStorage.setItem("last_casting_view", "settings"); 
                  router.push("/privacy"); 
                }}
                onTermsClick={() => { 
                  console.log("Navigating from settings to terms, saving last view: settings");
                  localStorage.setItem("last_casting_view", "settings"); 
                  router.push("/terms"); 
                }}
              />
            )}
          </>
        )}
      </main>

      {/* Global Comments Drawer tray overlay */}
      {activeCommentsVideoId && (
        <CommentsDrawer 
          videoId={activeCommentsVideoId} 
          onClose={() => setActiveCommentsVideoId(null)} 
        />
      )}
    </div>
  );
}
