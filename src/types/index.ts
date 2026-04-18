interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  location?: string;
  crops?: string[];
  avatar?: string;
}

interface Chat {
  _id: string;
  userId: string;
  title: string;
  messageCount: number;
  updatedAt: string;
}

interface Message {
  _id: string;
  chatId: string;
  sender: 'user' | 'assistant';
  content: string;
  imageUrl?: string;
  diseaseInfo?: {
    diseaseName: string;
    confidence: string;
    symptoms: string[];
    treatment: string[];
  };
  createdAt: string;
}
export type { User,Chat,Message}