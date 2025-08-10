
import { Sparkles, Video, MessageCircle, PenTool } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    {
      id: 'ai-companion',
      label: 'AI Companion',
      icon: Sparkles,
      color: 'text-blue-600'
    },
    {
      id: 'meetings',
      label: 'Meetings',
      icon: Video,
      color: 'text-blue-600'
    },
    {
      id: 'team-chat',
      label: 'Team Chat',
      icon: MessageCircle,
      color: 'text-blue-600'
    },
    {
      id: 'whiteboard',
      label: 'Whiteboard',
      icon: PenTool,
      color: 'text-blue-600'
    }
  ];

  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex space-x-8 overflow-x-auto scrollbar-hide sm:justify-start sm:space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  isActive
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default Header;