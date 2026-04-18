

import React, { useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { ChatBubble } from './ChatBubble';
import { ChatInput } from './ChatInput';

export const ChatWindow = () => {
  const { messages, loading } = useChat();
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 border-b border-gray-200 shadow-sm z-10">
        <h2 className="text-lg font-semibold text-gray-800">Umufasha w'Umuhinzi (AI)</h2>
        <p className="text-xs text-green-600 flex items-center gap-1">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Online - Kinyarwanda Support
        </p>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center mt-10 text-gray-400">
            <p>Murakaza neza! Ndishakora gufasha mu buhinzi.</p>
            <p className="text-sm mt-2">Shyiraho umwandike cyangwa ifoto y'ibimera byanduye.</p>
          </div>
        )}
        {messages.map((msg) => (
          <ChatBubble key={msg._id} message={msg} />
        ))}
        
        {loading && (
          <div className="flex gap-2 items-center text-gray-500 text-sm p-2">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Area */}
      <ChatInput />
    </div>
  );
};