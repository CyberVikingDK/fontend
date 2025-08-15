import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { WelcomeMessage } from './components/WelcomeMessage';
import { ConversationStarter } from './components/ConversationStarter';
import { ChatInput } from './components/ChatInput';

interface ChatHistoryItem {
  id: string;
  title: string;
  timestamp: string;
}

function App() {
  const [selectedChatId, setSelectedChatId] = useState<string>();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedModel, setSelectedModel] = useState('chat');
  const [selectedVisibility, setSelectedVisibility] = useState('private');

  // Mock chat history data
  const chatHistory: ChatHistoryItem[] = [
    { id: '1', title: 'Of course! Making a small room look bigger', timestamp: '2h ago' },
    { id: '2', title: 'Of course! Learning web development', timestamp: '4h ago' },
    { id: '3', title: 'Of course! Making AI art has gained', timestamp: '1d ago' },
    { id: '4', title: 'Of course! Finding your next great', timestamp: '2d ago' },
    { id: '5', title: 'Of course! Here is a detailed essay', timestamp: '3d ago' },
    { id: '6', title: 'Of course! This is an excellent', timestamp: '4d ago' },
    { id: '7', title: 'Of course! Here is a comprehensive', timestamp: '5d ago' },
  ];

  const conversationStarters = [
    {
      title: "What are the advantages of using Next.js?",
      description: ""
    },
    {
      title: "Write code to demonstrate Dijkstra's algorithm",
      description: ""
    },
    {
      title: "Help me write an essay about silicon valley",
      description: ""
    },
    {
      title: "What is the weather in San Francisco?",
      description: ""
    }
  ];

  const handleNewChat = () => {
    setSelectedChatId(undefined);
    console.log('Creating new chat...');
  };

  const handleSelectChat = (chatId: string) => {
    setSelectedChatId(chatId);
    console.log('Selected chat:', chatId);
  };

  const handleSendMessage = (message: string) => {
    console.log('Sending message:', message);
  };

  const handleStarterClick = (starter: string) => {
    console.log('Clicked starter:', starter);
    handleSendMessage(starter);
  };

  const handleToggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleModelChange = (modelId: string) => {
    setSelectedModel(modelId);
    console.log('Model changed to:', modelId);
  };

  const handleVisibilityChange = (visibilityId: string) => {
    setSelectedVisibility(visibilityId);
    console.log('Visibility changed to:', visibilityId);
  };
  return (
    <div className="h-screen bg-[#09090B] flex overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        chatHistory={chatHistory}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        selectedChatId={selectedChatId}
        isOpen={isSidebarOpen}
        onToggle={handleToggleSidebar}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Bar */}
        <TopBar 
          onToggleSidebar={handleToggleSidebar} 
          isSidebarOpen={isSidebarOpen}
          selectedModel={selectedModel}
          onModelChange={handleModelChange}
          selectedVisibility={selectedVisibility}
          onVisibilityChange={handleVisibilityChange}
        />

        {/* Chat Area */}
        <div className="flex-1 bg-[#09090B] flex flex-col">
          {/* Welcome Content */}
          <div className="flex-1 flex items-end justify-center p-8 pb-16">
            <div className="w-full max-w-4xl">
              <WelcomeMessage />
              
              {/* Conversation Starters Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-8">
                {conversationStarters.map((starter, index) => (
                  <ConversationStarter
                    key={index}
                    title={starter.title}
                    description={starter.description}
                    onClick={() => handleStarterClick(starter.title)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Chat Input */}
          <ChatInput onSendMessage={handleSendMessage} />
        </div>
      </div>
    </div>
  );
}

export default App;