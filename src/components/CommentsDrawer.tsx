"use client";

import React, { useState, useEffect, useRef, FormEvent } from "react";
import { useAppContext } from "@/context/AppContext";

interface CommentsDrawerProps {
  videoId: string;
  onClose: () => void;
}

export default function CommentsDrawer({ videoId, onClose }: CommentsDrawerProps) {
  const { videos, comments, addComment, toggleLikeComment } = useAppContext();
  const [commentText, setCommentText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const video = videos.find((v) => v.id === videoId);
  const videoComments = comments[videoId] || [];

  // Scroll to bottom when comment is added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [videoComments.length]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (commentText.trim()) {
      addComment(videoId, commentText);
      setCommentText("");
    }
  };

  if (!video) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-end md:items-center z-50 animate-fadeIn">
      {/* Click outside to close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Panel container */}
      <div className="relative w-full max-w-[480px] h-[80vh] md:h-[650px] bg-appCardBg border border-appBorder md:rounded-2xl rounded-t-2xl flex flex-col overflow-hidden shadow-2xl z-10 animate-slideUp">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-appBorder bg-appBg">
          <span className="font-bold text-sm text-appText">Comments</span>
          <button 
            onClick={onClose} 
            className="text-appText hover:scale-105 p-1 transition-transform"
            aria-label="Close comment pane"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4" ref={scrollRef}>
          {/* Creator description comment */}
          <div className="flex gap-3 items-start pb-4 border-b border-appBorder">
            <img src={video.creatorPic} className="w-8 h-8 rounded-full object-cover border border-appBorder" alt="Creator avatar" />
            <div>
              <p className="text-sm text-appText">
                <span className="font-bold mr-2 hover:underline cursor-pointer">
                  {video.creatorName.replace(/\s+/g, "").toLowerCase()}
                </span>
                {video.title}
              </p>
              <p className="text-xs text-appTextMuted mt-1 leading-relaxed">
                {video.desc}
              </p>
            </div>
          </div>

          {/* Comments List */}
          {videoComments.length === 0 ? (
            <div className="text-center py-12 text-appTextMuted text-sm">
              <p className="text-2xl mb-2">💬</p>
              <p>No comments yet. Start the conversation!</p>
            </div>
          ) : (
            videoComments.map((comment, index) => (
              <div key={index} className="flex gap-3 items-start group">
                {/* Author circle */}
                <div className="w-8 h-8 rounded-full bg-primary-gradient text-white flex items-center justify-center font-bold text-xs shrink-0 select-none">
                  {comment.author.substring(0, 2).toUpperCase()}
                </div>
                
                {/* Text block */}
                <div className="flex-1 bg-appDarkBg px-3 py-2.5 rounded-2xl">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-xs text-appText">{comment.author}</span>
                    <span className="text-[10px] text-appTextMuted">{comment.time}</span>
                  </div>
                  <p className="text-xs text-appText leading-relaxed">{comment.text}</p>
                  
                  {/* Actions under comment */}
                  <div className="flex gap-4 items-center mt-2 text-[10px] font-bold text-appTextMuted">
                    <button 
                      onClick={() => toggleLikeComment(videoId, index)}
                      className="hover:text-red-500 flex items-center gap-1 transition-colors"
                    >
                      <span>❤️</span> <span>{comment.likes || 0} Likes</span>
                    </button>
                    <button className="hover:text-violet-500">Reply</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer comment input */}
        <form 
          onSubmit={handleSubmit}
          className="p-3 border-t border-appBorder bg-appBg flex gap-2 items-center"
        >
          <input 
            type="text" 
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            className="flex-1 bg-appInputBg border border-appBorder rounded-full py-2 px-4 text-xs text-appText placeholder-appTextMuted focus:outline-none focus:border-violet-500 transition-colors"
          />
          <button 
            type="submit"
            disabled={!commentText.trim()}
            className="bg-primary-gradient text-white text-xs font-bold px-4 py-2 rounded-full hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100 transition-all shrink-0 cursor-pointer"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
}
