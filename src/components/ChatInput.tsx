import React, { useState, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import { Send, ImagePlus, X } from 'lucide-react';

export const ChatInput = () => {
  const [text, setText] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const { sendMessage, uploadImage, loading } = useChat();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    if (file) {
      await uploadImage(file);
      setFile(null);
      setText('');
    } else if (text.trim()) {
      await sendMessage(text);
      setText('');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-gray-200">
      {file && (
        <div className="mb-2 flex items-center gap-2 p-2 bg-gray-50 rounded-lg border border-gray-200 w-fit">
          <span className="text-sm text-gray-600 truncate max-w-[150px]">{file.name}</span>
          <button type="button" onClick={() => setFile(null)} className="text-red-500 hover:text-red-700">
            <X size={16} />
          </button>
        </div>
      )}

      <div className="flex gap-2 items-end">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="p-3 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors"
        >
          <ImagePlus />
        </button>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Andika ibibazo bijyanye n'ubuhinzi..."
          className="flex-1 border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:border-green-500 resize-none max-h-32"
          rows={1}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
        />

        <button
          type="submit"
          disabled={loading || (!text.trim() && !file)}
          className="p-3 bg-green-600 text-white rounded-full hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send size={20} />
        </button>
      </div>
    </form>
  );
};