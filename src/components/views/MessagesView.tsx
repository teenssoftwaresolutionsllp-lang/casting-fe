"use client";

import React, { useState, FormEvent, useEffect } from "react";
import { useAppContext } from "@/context/AppContext";

interface MessagesViewProps {
  selectedChatId: string | null;
  setSelectedChatId: (chatId: string | null) => void;
  onViewCreator: (creatorId: string) => void;
}

export default function MessagesView({
  selectedChatId,
  setSelectedChatId,
  onViewCreator
}: MessagesViewProps) {
  const { chats, markChatRead, sendChatMessage } = useAppContext();
  const [chatSearch, setChatSearch] = useState("");
  const [chatInputText, setChatInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (selectedChatId) {
      markChatRead(selectedChatId);
    }
  }, [selectedChatId, markChatRead]);

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!chatInputText.trim() || !selectedChatId) return;
    sendChatMessage(selectedChatId, chatInputText);
    setChatInputText("");
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 2500);
  };

  return (
    <div className="flex-1 flex max-w-[935px] w-full mx-auto md:py-6 md:px-4 h-[calc(100vh-60px)] md:h-[calc(100vh-80px)] overflow-hidden pb-20 md:pb-0 select-none">
      {/* 1. Chats List Panel (Left) */}
      <div className={`w-full md:w-[320px] lg:w-[360px] bg-appCardBg border border-appBorder md:rounded-l-2xl flex flex-col shrink-0 overflow-hidden ${selectedChatId ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b border-appBorder bg-appBg">
          <h3 className="font-extrabold text-base text-appText">Direct Messages</h3>
          <input 
            type="text"
            placeholder="Search chats..."
            value={chatSearch}
            onChange={(e) => setChatSearch(e.target.value)}
            className="w-full h-9.5 px-5 bg-appInputBg border border-appBorder rounded-full text-xs mt-3 text-appText focus:outline-none"
          />
        </div>

        {/* Chat list items */}
        <div className="flex-1 overflow-y-auto divide-y divide-appBorder">
          {chats.length === 0 ? (
            <div className="text-center py-16 text-appTextMuted text-xs">No active chats</div>
          ) : (
            chats
              .filter(c => c.creatorName.toLowerCase().includes(chatSearch.toLowerCase()))
              .map(c => (
                <div 
                  key={c.id}
                  onClick={() => {
                    setSelectedChatId(c.id);
                  }}
                  className={`p-3.5 flex items-center justify-between cursor-pointer transition-colors hover:bg-appDarkBg ${
                    selectedChatId === c.id ? 'bg-appDarkBg' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <img src={c.creatorPic} className="w-11 h-11 rounded-full object-cover border border-appBorder shrink-0" alt="Pic" />
                    <div className="overflow-hidden">
                      <h4 className="font-bold text-xs text-appText leading-tight truncate">{c.creatorName}</h4>
                      <p className="text-[10px] text-appTextMuted mt-1 truncate max-w-[180px]">{c.lastMessage}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className="text-[9px] text-appTextMuted">{c.time}</span>
                    {c.unread && (
                      <span className="w-2.5 h-2.5 bg-violet-500 rounded-full animate-ping"></span>
                    )}
                  </div>
                </div>
              ))
          )}
        </div>
      </div>

      {/* 2. Messages Bubble View Panel (Right) */}
      <div className={`flex-1 bg-appCardBg border-y border-r border-appBorder md:rounded-r-2xl flex flex-col overflow-hidden ${!selectedChatId ? 'hidden md:flex items-center justify-center text-appTextMuted p-10 bg-appDarkBg/20' : 'flex'}`}>
        {selectedChatId ? (() => {
          const activeChat = chats.find(c => c.id === selectedChatId);
          if (!activeChat) return null;

          return (
            <>
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3.5 border-b border-appBorder bg-appBg">
                <div className="flex items-center gap-3">
                  <button onClick={() => setSelectedChatId(null)} className="md:hidden p-2 text-appText font-bold text-sm">
                    ←
                  </button>
                  <img src={activeChat.creatorPic} className="w-9 h-9 rounded-full object-cover border" alt="Pic" />
                  <div>
                    <h4 className="font-bold text-xs text-appText leading-tight">{activeChat.creatorName}</h4>
                    <span className="text-[9px] text-success font-semibold">Online</span>
                  </div>
                </div>
                <button onClick={() => onViewCreator(activeChat.creatorId)} className="text-xs font-bold text-violet-500 hover:text-violet-600">
                  View Profile
                </button>
              </div>

              {/* Chat Bubble container */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-appDarkBg/10">
                {activeChat.messages.length === 0 ? (
                  <div className="text-center py-16 text-appTextMuted text-xs">No messages yet. Send a greeting!</div>
                ) : (
                  activeChat.messages.map((m, idx) => {
                    const isMe = m.sender === "me";
                    return (
                      <div key={idx} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                        <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-xs shadow-sm leading-relaxed select-text ${
                          isMe 
                            ? 'bg-primary-gradient text-white rounded-tr-none' 
                            : 'bg-appCardBg text-appText border border-appBorder rounded-tl-none'
                        }`}>
                          {m.text}
                        </div>
                        <span className="text-[9px] text-appTextMuted mt-1 px-1">{m.time} {isMe ? '✓✓' : ''}</span>
                      </div>
                    );
                  })
                )}

                {/* Simulated Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-2 text-xs text-appTextMuted italic px-1 animate-pulse">
                    <span>{activeChat.creatorName} is typing</span>
                    <span className="flex gap-0.5">
                      <span className="w-1 h-1 bg-appTextMuted rounded-full animate-bounce"></span>
                      <span className="w-1 h-1 bg-appTextMuted rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                      <span className="w-1 h-1 bg-appTextMuted rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                    </span>
                  </div>
                )}
              </div>

              {/* Input Bar */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-appBorder bg-appBg flex gap-2 items-center">
                <button type="button" onClick={() => alert("Emoji panel simulated")} className="text-lg p-1.5 hover:scale-105">😊</button>
                <input 
                  type="text"
                  placeholder="Type a message..."
                  value={chatInputText}
                  onChange={(e) => setChatInputText(e.target.value)}
                  className="flex-1 h-10 px-5 bg-appInputBg border border-appBorder rounded-full text-xs text-appText placeholder-appTextMuted focus:outline-none focus:border-violet-500"
                />
                <button 
                  type="submit"
                  disabled={!chatInputText.trim()}
                  className="bg-primary-gradient text-white text-xs font-bold px-5 h-10 rounded-full hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100 transition-all shrink-0 cursor-pointer"
                >
                  Send
                </button>
              </form>
            </>
          );
        })() : (
          <div className="text-center select-none animate-fadeIn">
            <div className="text-5xl mb-3">💬</div>
            <h3 className="font-bold text-sm text-appText">Your Messages</h3>
            <p className="text-xs text-appTextMuted mt-1">Select a creator from your explore or feed to start chatting.</p>
          </div>
        )}
      </div>
    </div>
  );
}
