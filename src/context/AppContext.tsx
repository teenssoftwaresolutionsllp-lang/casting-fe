/* eslint-disable react-hooks/purity, react-hooks/set-state-in-effect */
"use client";


import React, { createContext, useState, useEffect, ReactNode, useContext, useCallback } from "react";

import {
  Video,
  Comment,
  CommentsMap,
  Creator,
  Audition,
  Application,
  Chat,
  Notification,
  OwnProfile,
  AppContextProps
} from "@/types";

export const AppContext = createContext<AppContextProps | undefined>(undefined);

const DEFAULT_VIDEOS: Video[] = [
  {
    id: "vid-1",
    category: "Films",
    creatorId: "creator-jane",
    creatorName: "Jane Doe",
    creatorPic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    creatorCategory: "Actor",
    title: "Dramatic Monologue: Shakespeare's Hamlet",
    desc: "A passionate, self-taped modern interpretation of the classical monologue from Hamlet.",
    thumb: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
    likesCount: 142,
    viewsCount: 1240,
    liked: false
  },
  {
    id: "vid-2",
    category: "Ads",
    creatorId: "creator-alex",
    creatorName: "Alex Mercer",
    creatorPic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    creatorCategory: "Model",
    title: "Luxury Coffee Commercial Reel",
    desc: "Professional commercial shoot showcasing range of physical model expressions and hand movements.",
    thumb: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&q=80",
    likesCount: 98,
    viewsCount: 856,
    liked: false
  },
  {
    id: "vid-3",
    category: "Films",
    creatorId: "creator-maya",
    creatorName: "Maya Lin",
    creatorPic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    creatorCategory: "Dancer",
    title: "Contemporary Solo: Echoes of Time",
    desc: "A powerful visual modern contemporary dance exploration on the concept of temporal flow.",
    thumb: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
    likesCount: 221,
    viewsCount: 1940,
    liked: false
  }
];

const DEFAULT_COMMENTS: CommentsMap = {
  "vid-1": [
    { author: "Marc Jacobs", text: "Amazing eye contact! Truly felt that.", time: "2h ago", likes: 5 },
    { author: "Sophia Rose", text: "The pacing is absolute genius.", time: "1h ago", likes: 2 }
  ],
  "vid-2": [
    { author: "Liam Nees", text: "Perfect timing and lighting here.", time: "4h ago", likes: 8 }
  ],
  "vid-3": [
    { author: "Arjun Dev", text: "Beautifully captured motion!", time: "3h ago", likes: 11 }
  ]
};

const DEFAULT_CREATORS: Creator[] = [
  {
    id: "creator-jane",
    name: "Jane Doe",
    category: "Actor",
    bio: "Dramatic actor with 5+ years of experience. Always ready for next stage or camera opportunity.",
    pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    followers: "5.2K",
    videosCount: 2,
    handle: "@janedoe",
    following: false
  },
  {
    id: "creator-alex",
    name: "Alex Mercer",
    category: "Model",
    bio: "International fashion runway model. Experience working with leading lifestyle and luxury brands.",
    pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    followers: "12.8K",
    videosCount: 1,
    handle: "@alexmercer",
    following: false
  },
  {
    id: "creator-maya",
    name: "Maya Lin",
    category: "Dancer",
    bio: "Professional choreographer and contemporary dancer. Lover of movement, music, and dramatic expressions.",
    pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
    followers: "8.4K",
    videosCount: 1,
    handle: "@mayalin",
    following: false
  }
];

const DEFAULT_AUDITIONS: Audition[] = [
  {
    id: "aud-1",
    title: "Action Movie 2026",
    category: "Film",
    role: "Hero (Male, 25-35)",
    location: "Mumbai",
    pay: "₹50,000 - ₹2,00,000",
    deadline: "2026-12-15",
    lang: "Hindi",
    desc: "Seeking a passionate and physically fit actor to portray the principal protagonist character in an upcoming high-budget spy-thriller feature film. Martial arts skills or physical stunts background is highly preferred.",
    postDate: "2 days ago",
    contactName: "Vikram Bhatt (Casting Director)",
    postedByMe: true
  },
  {
    id: "aud-2",
    title: "Luxury Coffee Brand Ad Shoot",
    category: "Ad",
    role: "Lead Female Model (20-30)",
    location: "Delhi",
    pay: "₹20,000 flat day rate",
    deadline: "2026-11-10",
    lang: "English / Hindi",
    desc: "A premium direct-to-consumer coffee brand is shooting its next autumn visual campaign. Seeking models with expressive facial structures and graceful elegant hand presentation skills.",
    postDate: "5 days ago",
    contactName: "Rhea Kapoor Agency"
  },
  {
    id: "aud-3",
    title: "Music Video Backup Dancer",
    category: "Dancer",
    role: "Hip Hop Choreography Crew",
    location: "Bangalore",
    pay: "₹15,000 project payout",
    deadline: "2026-11-20",
    lang: "N/A",
    desc: "High energy, urban hip hop back-up dancers needed for a prominent music label's latest pop single. Fast pacing learning and coordination ability are required.",
    postDate: "1 week ago",
    contactName: "Pulse Studios"
  }
];

const DEFAULT_APPLICATIONS: Application[] = [
  {
    id: "app-mock-1",
    auditionId: "aud-2",
    auditionTitle: "Luxury Coffee Brand Ad Shoot",
    role: "Lead Female Model",
    status: "ACCEPTED",
    appliedDate: "3 days ago",
    deadline: "2026-11-10",
    coverLetter: "I have worked with two FMCG beverage shoots in the past and understand high-contrast studio face angles.",
    details: "Shoot Date Scheduled for: Oct 20th."
  }
];

const DEFAULT_CHATS: Chat[] = [
  {
    id: "chat-jane",
    creatorId: "creator-jane",
    creatorName: "Jane Doe",
    creatorPic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    lastMessage: "Hey! Are you free for that collaborative Shakespeare reading?",
    time: "5 min ago",
    unread: true,
    messages: [
      { sender: "other", text: "Hello! I saw your recent acting clip and was highly impressed.", time: "2:30 PM" },
      { sender: "me", text: "Thank you so much! I loved your dramatic monologue too.", time: "2:32 PM" },
      { sender: "other", text: "Hey! Are you free for that collaborative Shakespeare reading?", time: "2:35 PM" }
    ]
  },
  {
    id: "chat-alex",
    creatorId: "creator-alex",
    creatorName: "Alex Mercer",
    creatorPic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    lastMessage: "Sounds great! Catch you later.",
    time: "2 days ago",
    unread: false,
    messages: [
      { sender: "me", text: "Are you attending the runway audition next Monday?", time: "11:00 AM" },
      { sender: "other", text: "Yes! Got selected for final callback roster.", time: "11:15 AM" },
      { sender: "me", text: "Perfect! Best of luck with that.", time: "11:16 AM" },
      { sender: "other", text: "Sounds great! Catch you later.", time: "11:20 AM" }
    ]
  }
];

const DEFAULT_NOTIFICATIONS: Notification[] = [
  { id: "not-1", title: "New Audition Match!", text: "Action Movie 2026 matches your Actor profile settings.", time: "5 min ago", read: false },
  { id: "not-2", title: "Application Approved!", text: "Your application for the 'Coffee Brand Ad' has been ACCEPTED.", time: "1 hour ago", read: false },
  { id: "not-3", title: "Chat message received", text: "Jane Doe sent you an offer to collaborate.", time: "1 day ago", read: true }
];

const DEFAULT_OWN_PROFILE: OwnProfile = {
  name: "Audrey Hepburn",
  category: "Actor",
  bio: "Casting professional and performance artist. Looking for independent thriller projects.",
  location: "Los Angeles",
  instagram: "@audrey_stage",
  website: "www.audreyportfolio.space",
  pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [comments, setComments] = useState<CommentsMap>({});
  const [creators, setCreators] = useState<Creator[]>([]);
  const [auditions, setAuditions] = useState<Audition[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [chats, setChats] = useState<Chat[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [ownProfile, setOwnProfile] = useState<OwnProfile>({});
  const [isHydrated, setIsHydrated] = useState(false);
  const [theme, setTheme] = useState("light");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Initialize and Hydrate from LocalStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedVideos = localStorage.getItem("eh_videos");
      const storedComments = localStorage.getItem("eh_comments");
      const storedCreators = localStorage.getItem("eh_creators");
      const storedAuditions = localStorage.getItem("eh_auditions");
      const storedApplications = localStorage.getItem("eh_applications");
      const storedChats = localStorage.getItem("eh_chats");
      const storedNotifications = localStorage.getItem("eh_notifications");
      const storedProfile = localStorage.getItem("eh_own_profile");
      const storedTheme = localStorage.getItem("eh_theme");
      const storedLogin = localStorage.getItem("eh_logged_in");

      setVideos(storedVideos ? JSON.parse(storedVideos) : DEFAULT_VIDEOS);
      setComments(storedComments ? JSON.parse(storedComments) : DEFAULT_COMMENTS);
      setCreators(storedCreators ? JSON.parse(storedCreators) : DEFAULT_CREATORS);
      setAuditions(storedAuditions ? JSON.parse(storedAuditions) : DEFAULT_AUDITIONS);
      setApplications(storedApplications ? JSON.parse(storedApplications) : DEFAULT_APPLICATIONS);
      setChats(storedChats ? JSON.parse(storedChats) : DEFAULT_CHATS);
      setNotifications(storedNotifications ? JSON.parse(storedNotifications) : DEFAULT_NOTIFICATIONS);
      setOwnProfile(storedProfile ? JSON.parse(storedProfile) : DEFAULT_OWN_PROFILE);
      setTheme(storedTheme || "light");
      setIsLoggedIn(storedLogin === "true");
      setIsHydrated(true);
    }
  }, []);

  // Save to LocalStorage whenever states change
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_videos", JSON.stringify(videos));
    }
  }, [videos, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_comments", JSON.stringify(comments));
    }
  }, [comments, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_creators", JSON.stringify(creators));
    }
  }, [creators, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_auditions", JSON.stringify(auditions));
    }
  }, [auditions, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_applications", JSON.stringify(applications));
    }
  }, [applications, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_chats", JSON.stringify(chats));
    }
  }, [chats, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_notifications", JSON.stringify(notifications));
    }
  }, [notifications, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_own_profile", JSON.stringify(ownProfile));
    }
  }, [ownProfile, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_theme", theme);
      document.documentElement.setAttribute("data-theme", theme);
    }
  }, [theme, isHydrated]);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("eh_logged_in", isLoggedIn ? "true" : "false");
    }
  }, [isLoggedIn, isHydrated]);

  // Auth Operations
  const login = (identifier?: string, password?: string) => {
    setIsLoggedIn(true);
    return true;
  };

  const logout = () => {
    setIsLoggedIn(false);
  };

  // Video Likes & Actions
  const toggleLikeVideo = (videoId: string) => {
    setVideos(prev =>
      prev.map(v => {
        if (v.id === videoId) {
          const newLiked = !v.liked;
          return {
            ...v,
            liked: newLiked,
            likesCount: newLiked ? v.likesCount + 1 : v.likesCount - 1
          };
        }
        return v;
      })
    );
  };

  const incrementViewCount = (videoId: string) => {
    setVideos(prev =>
      prev.map(v => (v.id === videoId ? { ...v, viewsCount: v.viewsCount + 1 } : v))
    );
  };

  // Comments Operations
  const addComment = (videoId: string, text: string) => {
    if (!text.trim()) return;
    const author = ownProfile.name || "Audrey Hepburn";
    const newComment: Comment = {
      author,
      text,
      time: "Just now",
      likes: 0
    };
    setComments(prev => {
      const thread = prev[videoId] ? [...prev[videoId]] : [];
      return {
        ...prev,
        [videoId]: [...thread, newComment]
      };
    });
  };

  const toggleLikeComment = (videoId: string, index: number) => {
    setComments(prev => {
      const thread = prev[videoId] ? [...prev[videoId]] : [];
      if (thread[index]) {
        thread[index] = {
          ...thread[index],
          likes: (thread[index].likes || 0) + 1
        };
      }
      return {
        ...prev,
        [videoId]: thread
      };
    });
  };

  // Creator Actions
  const toggleFollowCreator = (creatorId: string) => {
    setCreators(prev =>
      prev.map(c => {
        if (c.id === creatorId) {
          const nextFollowing = !c.following;
          return {
            ...c,
            following: nextFollowing,
            followers: nextFollowing ? "12.9K" : "12.8K"
          };
        }
        return c;
      })
    );
  };

  // Direct Message Operations
  const startChat = (creatorId: string, name: string, pic: string) => {
    const existingChat = chats.find(c => c.creatorId === creatorId);
    if (!existingChat) {
      const newChat: Chat = {
        id: `chat-${creatorId}-${Date.now()}`,
        creatorId,
        creatorName: name,
        creatorPic: pic,
        lastMessage: "Conversation Started",
        time: "Just now",
        unread: false,
        messages: []
      };
      setChats(prev => [newChat, ...prev]);
      return newChat.id;
    }
    return existingChat.id;
  };

  const sendChatMessage = (chatId: string, text: string) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let targetCreatorName = "";

    setChats(prev =>
      prev.map(c => {
        if (c.id === chatId) {
          targetCreatorName = c.creatorName;
          return {
            ...c,
            lastMessage: text,
            time: "Just now",
            unread: false,
            messages: [...c.messages, { sender: "me", text, time: nowStr }]
          };
        }
        return c;
      })
    );

    // Auto reply simulation
    setTimeout(() => {
      const automatedReplies = [
        "Thank you for reaching out! Let me check my scheduling roster.",
        "I watched your performance reel and am absolutely down to collaborate on this!",
        "Let's jump on a visual zoom call tomorrow to exchange dramatic ideas.",
        "That sounds incredibly promising. Let me speak with my talent agency lead."
      ];
      const randomReply = automatedReplies[Math.floor(Math.random() * automatedReplies.length)];
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setChats(currentChats =>
        currentChats.map(c => {
          if (c.id === chatId) {
            return {
              ...c,
              lastMessage: randomReply,
              time: "Just now",
              messages: [...c.messages, { sender: "other", text: randomReply, time: replyTime }]
            };
          }
          return c;
        })
      );

      // Trigger system notification if user is not in chats
      addNotification("New Chat Message", `${targetCreatorName} sent a reply.`);
    }, 2500);
  };

  const markChatRead = useCallback((chatId: string) => {
    setChats(prev =>
      prev.map(c => (c.id === chatId ? { ...c, unread: false } : c))
    );
  }, []);

  // Auditions & Application Operations
  const submitApplication = (auditionId: string, coverLetter: string) => {
    const audition = auditions.find(a => a.id === auditionId);
    if (!audition) return;

    const newApp: Application = {
      id: `app-${Date.now()}`,
      auditionId,
      auditionTitle: audition.title,
      role: audition.role,
      status: "PENDING",
      appliedDate: "Just now",
      deadline: audition.deadline,
      coverLetter,
      details: "Pending selection decision callback from review agency panel."
    };

    setApplications(prev => [newApp, ...prev]);

    // Simulate approval timer
    setTimeout(() => {
      setApplications(currentApps =>
        currentApps.map(ap => {
          if (ap.id === newApp.id) {
            return {
              ...ap,
              status: "SHORTLISTED",
              details: "Action Required: Audition callback. Arrange a live screening session."
            };
          }
          return ap;
        })
      );
      addNotification("Casting callback!", `Your screening portfolio for '${audition.title}' was shortlisted.`);
    }, 8000);
  };

  const withdrawApplication = (appId: string) => {
    setApplications(prev => prev.filter(ap => ap.id !== appId));
  };

  // Notifications Operations
  const addNotification = (title: string, text: string) => {
    const newNot: Notification = {
      id: `not-${Date.now()}`,
      title,
      text,
      time: "Just now",
      read: false
    };
    setNotifications(prev => [newNot, ...prev]);
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const markAllNotificationsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const postAudition = useCallback((newAud: Omit<Audition, "id" | "postDate" | "contactName" | "postedByMe">) => {
    const audition: Audition = {
      ...newAud,
      id: `aud-${Date.now()}`,
      postDate: "Just now",
      contactName: ownProfile.name || "Audrey Hepburn",
      postedByMe: true
    };
    setAuditions(prev => [audition, ...prev]);
  }, [ownProfile]);


  return (
    <AppContext.Provider
      value={{
        videos,
        comments,
        creators,
        auditions,
        applications,
        chats,
        notifications,
        ownProfile,
        isHydrated,
        theme,
        isLoggedIn,
        setTheme,
        setOwnProfile,
        login,
        logout,
        toggleLikeVideo,
        incrementViewCount,
        addComment,
        toggleLikeComment,
        toggleFollowCreator,
        startChat,
        sendChatMessage,
        markChatRead,
        submitApplication,
        withdrawApplication,
        addNotification,
        clearAllNotifications,
        markAllNotificationsRead,
        postAudition
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within an AppProvider");
  }
  return context;
};

