"use client";

import React, { useState, useRef, FormEvent } from "react";
import { useAppContext } from "@/context/AppContext";
import { Video } from "@/types";

interface VideoCardProps {
  video: Video;
  onViewCreator: (creatorId: string) => void;
  onOpenComments: (videoId: string) => void;
}

export default function VideoCard({ video, onViewCreator, onOpenComments }: VideoCardProps) {
  const { toggleLikeVideo, comments, addComment } = useAppContext();
  const [showHeartPulse, setShowHeartPulse] = useState(false);
  const [commentText, setCommentText] = useState("");
  const lastTap = useRef<number | null>(null);

  const videoComments = comments[video.id] || [];

  // Double-tap like gesture (Instagram style)
  const handleDoubleTap = () => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    if (lastTap.current && now - lastTap.current < DOUBLE_PRESS_DELAY) {
      if (!video.liked) {
        toggleLikeVideo(video.id);
      }
      setShowHeartPulse(true);
      setTimeout(() => setShowHeartPulse(false), 800);
    } else {
      lastTap.current = now;
    }
  };

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      addComment(video.id, commentText);
      setCommentText("");
    }
  };

  return (
    <div className="bg-appCardBg border border-appBorder rounded-2xl overflow-hidden mb-6 shadow-app max-w-[480px] w-full mx-auto transition-all">
      {/* 1. Header (Creator Profile Block) */}
      <div className="flex items-center justify-between p-3.5 select-none">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => onViewCreator(video.creatorId)}
        >
          <img 
            src={video.creatorPic} 
            className="w-9 h-9 rounded-full object-cover border border-appBorder group-hover:scale-105 transition-transform" 
            alt={video.creatorName} 
          />
          <div>
            <h4 className="font-bold text-sm text-appText leading-tight hover:underline">
              {video.creatorName}
            </h4>
            <p className="text-xs text-appTextMuted">
              {video.creatorCategory}
            </p>
          </div>
        </div>
        <span className="text-[11px] font-bold bg-appDarkBg text-violet-500 px-3 py-1.5 rounded-full select-none">
          {video.category}
        </span>
      </div>

      {/* 2. Media Player Frame (Double tap to like) */}
      <div 
        className="relative w-full aspect-square md:aspect-[4/5] bg-black overflow-hidden cursor-pointer select-none"
        onClick={handleDoubleTap}
      >
        <img 
          src={video.thumb} 
          className="w-full h-full object-cover opacity-90 transition-opacity hover:opacity-100" 
          alt="Video Feed Poster" 
        />
        
        {/* Double-tap pulse overlay */}
        {showHeartPulse && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              className="w-20 h-20 text-white animate-heart-pulse drop-shadow-lg"
            >
              <path d="m11.645 20.91l-.007-.003l-.003-.001l-.012-.006l-.037-.019l-.114-.057a26.07 26.07 0 0 1-3.6-2.028c-2.9-1.992-5.35-4.49-6.027-6.529C1.192 10.125 1 9.176 1 8.25C1 5.318 3.25 3 6.002 3c1.7 0 3.125.962 3.862 2.373c.738-1.41 2.16-2.373 3.864-2.373C16.5 3 18.75 5.318 18.75 8.25c0 .926-.192 1.875-.87 2.804c-.677 2.037-3.128 4.537-6.026 6.53a26.07 26.07 0 0 1-3.6 2.027l-.113.058l-.038.019l-.012.006l-.004.002l-.006.003L12 21.25l-.355-.34Z" />
            </svg>
          </div>
        )}

        {/* Video simulation play badge */}
        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-white font-bold text-xs flex items-center gap-1.5 shadow-md">
          <span className="text-xs">▶</span>
          <span>PLAY REEL</span>
        </div>
      </div>

      {/* 3. Interaction Actions Bar */}
      <div className="px-4 py-3 select-none">
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-4">
            {/* Heart Button */}
            <button 
              onClick={() => toggleLikeVideo(video.id)} 
              className={`p-0.5 hover:scale-110 active:scale-90 transition-transform ${video.liked ? 'text-red-500' : 'text-appText'}`}
            >
              {video.liked ? (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                  <path d="m11.645 20.91l-.007-.003l-.003-.001l-.012-.006l-.037-.019l-.114-.057a26.07 26.07 0 0 1-3.6-2.028c-2.9-1.992-5.35-4.49-6.027-6.529C1.192 10.125 1 9.176 1 8.25C1 5.318 3.25 3 6.002 3c1.7 0 3.125.962 3.862 2.373c.738-1.41 2.16-2.373 3.864-2.373C16.5 3 18.75 5.318 18.75 8.25c0 .926-.192 1.875-.87 2.804c-.677 2.037-3.128 4.537-6.026 6.53a26.07 26.07 0 0 1-3.6 2.027l-.113.058l-.038.019l-.012.006l-.004.002l-.006.003L12 21.25l-.355-.34Z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
              )}
            </button>
            
            {/* Comment Bubble */}
            <button 
              onClick={() => onOpenComments(video.id)} 
              className="text-appText hover:scale-110 transition-transform p-0.5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641l-.318 1.235a.75.75 0 0 0 .933.933l1.235-.318c.6-.154 1.194.154 1.64.586A8.97 8.97 0 0 0 12 20.25Z" />
              </svg>
            </button>
            
            {/* Share Airplane */}
            <button 
              onClick={() => alert("Link copied to clipboard!")} 
              className="text-appText hover:scale-110 transition-transform p-0.5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
              </svg>
            </button>
          </div>
          
          {/* Bookmark Save Flag */}
          <button onClick={() => alert("Reel saved to collection!")} className="text-appText hover:scale-110 transition-transform p-0.5">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.03 1.907 1.001 1.907 2.1v14.078c0 .618-.68 1.008-1.202.687L12 16.16l-6.298 3.927c-.522.321-1.202-.07-1.202-.687V5.422c0-1.1.8-2.07 1.907-2.1a48.563 48.563 0 0 1 11.186 0Z" />
            </svg>
          </button>
        </div>

        {/* 4. Text Details & Captions */}
        <div className="space-y-1">
          <div className="font-bold text-sm text-appText">
            {video.likesCount.toLocaleString()} likes
          </div>
          
          <div className="text-sm text-appText">
            <span className="font-bold mr-2 hover:underline cursor-pointer" onClick={() => onViewCreator(video.creatorId)}>
              {video.creatorName.replace(/\s+/g, "").toLowerCase()}
            </span>
            <span className="font-medium text-appTextMuted">{video.title}</span>
          </div>

          {video.desc && (
            <p className="text-xs text-appTextMuted leading-relaxed pt-0.5">
              {video.desc}
            </p>
          )}

          {/* Comment Links */}
          {videoComments.length > 0 ? (
            <button 
              onClick={() => onOpenComments(video.id)}
              className="text-xs text-appTextMuted font-semibold pt-1 hover:text-violet-500 transition-colors block text-left"
            >
              View all {videoComments.length} comments
            </button>
          ) : (
            <button 
              onClick={() => onOpenComments(video.id)}
              className="text-xs text-appTextMuted font-semibold pt-1 hover:text-violet-500 transition-colors block text-left"
            >
              Write the first comment...
            </button>
          )}
          
          <span className="text-[10px] text-appTextMuted uppercase tracking-wider block pt-0.5">
            👁️ {video.viewsCount.toLocaleString()} views
          </span>
        </div>
      </div>

      {/* 5. Inline Comment Input Bar */}
      <form 
        onSubmit={handleCommentSubmit}
        className="flex items-center justify-between border-t border-appBorder py-2.5 px-4 bg-appBg select-none"
      >
        <input 
          type="text" 
          placeholder="Add a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          className="bg-transparent border-none text-sm text-appText placeholder-appTextMuted w-full focus:outline-none focus:ring-0 mr-4"
        />
        <button 
          type="submit" 
          disabled={!commentText.trim()}
          className="text-xs font-bold text-violet-500 hover:text-violet-600 disabled:opacity-40 disabled:hover:text-violet-500 transition-all cursor-pointer"
        >
          Post
        </button>
      </form>
    </div>
  );
}
