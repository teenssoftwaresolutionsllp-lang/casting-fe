export interface Video {
  id: string;
  category: string;
  creatorId: string;
  creatorName: string;
  creatorPic: string;
  creatorCategory: string;
  title: string;
  desc: string;
  thumb: string;
  likesCount: number;
  viewsCount: number;
  liked: boolean;
}

export interface Comment {
  author: string;
  text: string;
  time: string;
  likes: number;
}

export type CommentsMap = Record<string, Comment[]>;

export interface Creator {
  id: string;
  name: string;
  category: string;
  bio: string;
  pic: string;
  followers: string;
  videosCount: number;
  handle: string;
  following: boolean;
}

export interface Audition {
  id: string;
  title: string;
  category: string;
  role: string;
  location: string;
  pay: string;
  deadline: string;
  lang: string;
  desc: string;
  postDate: string;
  contactName: string;
  postedByMe?: boolean;
}

export interface Application {
  id: string;
  auditionId: string;
  auditionTitle: string;
  role: string;
  status: string; // "PENDING" | "ACCEPTED" | "REJECTED" | "SHORTLISTED"
  appliedDate: string;
  deadline: string;
  coverLetter: string;
  details: string;
}

export interface Message {
  sender: 'me' | 'other';
  text: string;
  time: string;
}

export interface Chat {
  id: string;
  creatorId: string;
  creatorName: string;
  creatorPic: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  messages: Message[];
}

export interface Notification {
  id: string;
  title: string;
  text: string;
  time: string;
  read: boolean;
}

export interface OwnProfile {
  name?: string;
  category?: string;
  bio?: string;
  location?: string;
  instagram?: string;
  website?: string;
  pic?: string;
}

export interface AppContextProps {
  videos: Video[];
  comments: CommentsMap;
  creators: Creator[];
  auditions: Audition[];
  applications: Application[];
  chats: Chat[];
  notifications: Notification[];
  ownProfile: OwnProfile;
  isHydrated: boolean;
  theme: string;
  isLoggedIn: boolean;
  setTheme: (theme: string) => void;
  setOwnProfile: React.Dispatch<React.SetStateAction<OwnProfile>>;
  login: (identifier?: string, password?: string) => boolean;
  logout: () => void;
  toggleLikeVideo: (videoId: string) => void;
  incrementViewCount: (videoId: string) => void;
  addComment: (videoId: string, text: string) => void;
  toggleLikeComment: (videoId: string, index: number) => void;
  toggleFollowCreator: (creatorId: string) => void;
  startChat: (creatorId: string, name: string, pic: string) => string;
  sendChatMessage: (chatId: string, text: string) => void;
  markChatRead: (chatId: string) => void;
  submitApplication: (auditionId: string, coverLetter: string) => void;
  withdrawApplication: (appId: string) => void;
  addNotification: (title: string, text: string) => void;
  clearAllNotifications: () => void;
  markAllNotificationsRead: () => void;
  postAudition: (newAud: Omit<Audition, "id" | "postDate" | "contactName" | "postedByMe">) => void;
}
