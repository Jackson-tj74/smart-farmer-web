
SMART FARMER WEB

The official web client for the Smart Farmer Assistant. Built with React and TypeScript, this application provides a responsive interface for farmers to access AI advice and manage their agricultural data.

FEATURES

Interactive Chat UI: Real-time messaging interface with typing indicators.
Image Upload: Drag-and-drop support for uploading crop disease images.
Dashboard: Role-specific views for Farmers, Buyers, and Providers.
State Management: React Context API for managing auth and chat sessions.
Responsive Design: Styled with Tailwind CSS for mobile and desktop support.


TECH STACK

Framework: React 18 with Vite
Language: TypeScript
Styling: Tailwind CSS
HTTP Client: Axios
State: React Context API


INSTALLATION

Clone the repository
git clone https://github.com/your-username/smart-farmer-web.gitcd smart-farmer-web
Install dependencies
npm install
Configure Environment VariablesCreate a .env file in the root directory:
VITE_API_URL=http://localhost:5000/api
Run the development server
npm run dev
Open http://localhost:5173 to view it in the browser.


 Project Structure
smart-farmer-web/
├── src/
│ ├── api/
│ │ ├── client.ts # Axios instance setup
│ │ ├── auth.api.ts # Auth endpoints
│ │ └── chat.api.ts # Chat endpoints
│ ├── components/
│ │ ├── chat/
│ │ │ ├── ChatWindow.tsx # Main chat container
│ │ │ ├── ChatInput.tsx # Text & Image input
│ │ │ ├── ChatBubble.tsx # Message display
│ │ │ └── TypingIndicator.tsx
│ │ ├── layout/
│ │ │ ├── Navbar.tsx
│ │ │ └── Sidebar.tsx
│ │ └── ui/ # Reusable UI components (Button, Modal, etc.)
│ ├── context/
│ │ ├── AuthContext.tsx # Manages user session
│ │ └── ChatContext.tsx # Manages active chat state
│ ├── pages/
│ │ ├── Login.tsx
│ │ ├── Chat.tsx # Chat page wrapper
│ │ └── Dashboard.tsx
│ └── types/
│ └── index.ts # Shared TypeScript interfaces
├── index.html
├── package.json
└── vite.config.ts


TO START PROJECTS FROM SCRATCH

# 1. Go back to the main folder
cd ..

# 2. Create the frontend folder
mkdir smart-farmer-web

# 3. Go into the frontend folder
cd smart-farmer-web

# 4. Initialize a new Node.js project
npm init -y

# 5. Install React, Vite, and other dependencies
npm install react react-dom react-router-dom axios lucide-react clsx tailwind-merge

# 6. Install Development Dependencies
npm install -D @types/react @types/react-dom typescript vite @vitejs/plugin-react tailwindcss postcss autoprefixer

npx tailwindcss init -p

# Create the src folder and subfolders
mkdir -p src/api src/components src/context src/pages src/utils src/types