import React from 'react';
import { Navbar } from '../components/Navbar';
import { ChatWindow } from '../components/ChatWindow';

export const Chat = () => {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <ChatWindow />
    </div>
  );
};