import React, { createContext, useContext, useState } from 'react';
import * as Types from '../types';
import * as chatApi from '../api/chat.api';

interface ChatContextType {
  messages: Types.Message[];
  sendMessage: (text: string, currentChatId?: string) => Promise<string | undefined>;
  uploadImage: (file: File, currentChatId?: string) => Promise<void>;
  loading: boolean;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: React.ReactNode }) => {
  const [messages, setMessages] = useState<Types.Message[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text: string, currentChatId?: string) => {
    setLoading(true);
    // Optimistic update
    const tempUserMsg: Types.Message = {
      _id: Date.now().toString(),
      chatId: currentChatId || '',
      sender: 'user',
      content: text,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);

    try {
      const data = await chatApi.sendMessage(text, currentChatId);
      // Update with real messages (overwrite optimistic)
      setMessages([tempUserMsg, data.message]); 
      return data.chatId;
    } catch (error) {
      console.error('Error sending message', error);
    } finally {
      setLoading(false);
    }
  };

  const uploadImage = async (file: File, currentChatId?: string) => {
    setLoading(true);
    const tempUserMsg: Types.Message = {
      _id: Date.now().toString(),
      chatId: currentChatId || '',
      sender: 'user',
      content: 'Uploading image...',
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);

    try {
      const data = await chatApi.uploadDiseaseImage(file, currentChatId);
      setMessages((prev) => [...prev.slice(0, -1), data.message]); // Replace loading msg
    } catch (error) {
      console.error('Error uploading', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ChatContext.Provider value={{ messages, sendMessage, uploadImage, loading }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within ChatProvider');
  return context;
};