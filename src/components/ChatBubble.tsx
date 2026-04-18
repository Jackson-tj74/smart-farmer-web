import React from 'react';
import * as Types from '../types';
import { cn } from '../utils/cn';
import { Bot, User, AlertTriangle } from 'lucide-react';

interface ChatBubbleProps {
  message: Types.Message;
}

export const ChatBubble = ({ message }: ChatBubbleProps) => {
  const isUser = message.sender === 'user';

  return (
    <div className={cn("flex mb-4 gap-2", isUser ? "justify-end" : "justify-start")}>
      {!isUser && <Bot className="w-8 h-8 bg-green-100 text-green-700 rounded-full p-1" />}
      
      <div className={cn(
        "flex flex-col max-w-[80%] gap-2",
        isUser ? "items-end" : "items-start"
      )}>
        {/* Image Display */}
        {message.imageUrl && (
          <img 
            src={`http://localhost:5000/${message.imageUrl}`} // Adjust if you have static serving setup
            alt="Upload" 
            className="rounded-lg max-h-48 object-cover border border-gray-200"
          />
        )}

        {/* Disease Info Card */}
        {message.diseaseInfo && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-1 animate-fade-in">
            <div className="flex items-center gap-2 text-red-700 font-bold mb-2">
              <AlertTriangle size={16} />
              <span>Disease Detected</span>
            </div>
            <p className="text-sm font-semibold text-red-900">{message.diseaseInfo.diseaseName}</p>
            <div className="mt-2 text-xs text-gray-700 space-y-1">
              <p><strong>Treatment:</strong></p>
              <ul className="list-disc pl-4">
                {message.diseaseInfo.treatment.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          </div>
        )}

        {/* Text Content */}
        <div className={cn(
          "rounded-2xl px-4 py-2 text-sm shadow-sm",
          isUser 
            ? "bg-green-600 text-white rounded-br-none" 
            : "bg-white text-gray-800 border border-gray-200 rounded-bl-none"
        )}>
          {message.content}
        </div>
        
        <span className="text-[10px] text-gray-400">
          {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>

      {isUser && <User className="w-8 h-8 bg-gray-200 text-gray-600 rounded-full p-1" />}
    </div>
  );
};