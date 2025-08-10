import React from 'react';
import { ArrowRight,  Users, MessageSquare, PenTool, Sparkles, Video } from 'lucide-react';

interface TabContentProps {
  activeTab: string;
}

const TabContent: React.FC<TabContentProps> = ({ activeTab }) => {
  const getContent = () => {
    switch (activeTab) {
      case 'ai-companion':
        return {
          title: 'Get time back with an AI assistant',
          description: 'Make more time for work that energizes you with AI Companion. This assistant operates in Zoom\'s work platform to complete tasks from note-taking to agenda-making.',
          buttonText: 'Learn more',
          icon: Sparkles,
          mockupContent: (
            <div className="bg-white rounded-b-lg shadow-2xl overflow-hidden">
              {/* Top bar */}
              <div className="bg-blue-600 p-2 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-white text-sm font-medium">17:59</div>
                  <div className="text-white/80 text-xs">Tuesday, November 5</div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-white/20 rounded"></div>
                  <div className="w-6 h-6 bg-white/20 rounded"></div>
                  <div className="w-6 h-6 bg-white/20 rounded"></div>
                </div>
              </div>

              {/* App icons */}
              <div className="p-4 border-b">
                <div className="flex space-x-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-lg"></div>
                  <div className="w-10 h-10 bg-blue-500 rounded-lg"></div>
                  <div className="w-10 h-10 bg-blue-600 rounded-lg"></div>
                  <div className="w-10 h-10 bg-gray-300 rounded-lg"></div>
                </div>
              </div>

              {/* Chat interface */}
              <div className="p-4 space-y-4">
                <div className="text-sm font-medium text-gray-800">Today ▼</div>
                
                <div className="space-y-3">
                  <div className="text-xs text-gray-600">Your Recent Schedule a Meeting</div>
                  <div className="text-xs text-gray-800 leading-relaxed">
                    JIRA - M24<br />
                    Nov 05, 2024
                  </div>
                  
                  <div className="mt-6">
                    <div className="text-xs text-gray-600 mb-2">AI Responses</div>
                    <div className="space-y-3">
                      <div className="bg-gray-100 p-3 rounded-lg text-xs leading-relaxed">
                        Can you set up<br />
                        a Jira board for decision<br />
                        tracking?
                      </div>
                      
                      <div className="bg-blue-50 p-3 rounded-lg text-xs leading-relaxed border-l-3 border-blue-500">
                        What key requirements<br />
                        should I focus on when<br />
                        setting up the board?
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Assistant indicator */}
              <div className="absolute top-20 right-4 bg-blue-600 text-white p-2 rounded-lg text-xs">
                <div className="flex items-center space-x-1">
                  <Sparkles className="w-4 h-4" />
                  <span>AI Companion</span>
                </div>
              </div>
            </div>
          )
        };

      case 'meetings':
        return {
          title: 'Host seamless video meetings',
          description: 'Connect with your team through high-quality video meetings. Schedule, join, and manage meetings with advanced features like screen sharing, recording, and breakout rooms.',
          buttonText: 'Start meeting',
          icon: Video,
          mockupContent: (
            <div className="bg-white rounded-b-lg shadow-2xl overflow-hidden">
              {/* Meeting interface */}
              <div className="bg-gray-900 p-4 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-sm">Team Standup - 15 participants</div>
                  <div className="text-xs bg-red-600 px-2 py-1 rounded">REC</div>
                </div>
                
                {/* Video grid */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-gray-700 aspect-video rounded flex items-center justify-center">
                      <Users className="w-6 h-6 text-gray-400" />
                    </div>
                  ))}
                </div>
                
                {/* Controls */}
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                    <Video className="w-5 h-5" />
                  </div>
                  <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                    <span className="text-xs">End</span>
                  </div>
                  <div className="w-10 h-10 bg-gray-600 rounded-full flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          )
        };

      case 'team-chat':
        return {
          title: 'Stay connected with team chat',
          description: 'Keep conversations organized with channels, direct messages, and file sharing. Collaborate in real-time with your team members across different projects and departments.',
          buttonText: 'Open chat',
          icon: MessageSquare,
          mockupContent: (
            <div className="bg-white rounded-b-lg shadow-2xl overflow-hidden">
              {/* Chat interface */}
              <div className="flex h-80">
                {/* Sidebar */}
                <div className="w-1/3 bg-gray-50 border-r p-4">
                  <div className="text-sm font-medium mb-4">Channels</div>
                  <div className="space-y-2">
                    <div className="text-xs text-gray-600 p-2 bg-blue-50 rounded"># general</div>
                    <div className="text-xs text-gray-600 p-2 hover:bg-gray-100 rounded"># development</div>
                    <div className="text-xs text-gray-600 p-2 hover:bg-gray-100 rounded"># design</div>
                  </div>
                  
                  <div className="text-sm font-medium mt-6 mb-4">Direct Messages</div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded">
                      <div className="w-6 h-6 bg-green-500 rounded-full"></div>
                      <span className="text-xs">John Doe</span>
                    </div>
                    <div className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded">
                      <div className="w-6 h-6 bg-yellow-500 rounded-full"></div>
                      <span className="text-xs">Jane Smith</span>
                    </div>
                  </div>
                </div>
                
                {/* Chat area */}
                <div className="flex-1 p-4">
                  <div className="text-sm font-medium mb-4"># general</div>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                      <div>
                        <div className="text-xs font-medium">Alice Johnson</div>
                        <div className="text-xs text-gray-600">Good morning team! Ready for today's sprint?</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-2">
                      <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                      <div>
                        <div className="text-xs font-medium">Bob Wilson</div>
                        <div className="text-xs text-gray-600">Absolutely! Let's make it count 🚀</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        };

      case 'whiteboard':
        return {
          title: 'Collaborate on digital whiteboards',
          description: 'Brainstorm, plan, and visualize ideas together with interactive whiteboards. Use templates, sticky notes, and drawing tools to bring your concepts to life.',
          buttonText: 'Create board',
          icon: PenTool,
          mockupContent: (
            <div className="bg-white rounded-b-lg shadow-2xl overflow-hidden">
              {/* Whiteboard interface */}
              <div className="bg-gray-50 p-4">
                {/* Toolbar */}
                <div className="flex items-center space-x-4 mb-4 p-2 bg-white rounded shadow-sm">
                  <PenTool className="w-5 h-5 text-gray-600" />
                  <div className="w-px h-6 bg-gray-300"></div>
                  <div className="flex space-x-2">
                    <div className="w-6 h-6 bg-black rounded"></div>
                    <div className="w-6 h-6 bg-red-500 rounded"></div>
                    <div className="w-6 h-6 bg-blue-500 rounded"></div>
                    <div className="w-6 h-6 bg-green-500 rounded"></div>
                  </div>
                </div>
                
                {/* Canvas */}
                <div className="bg-white h-64 rounded border-2 border-dashed border-gray-300 relative overflow-hidden">
                  {/* Sticky notes */}
                  <div className="absolute top-4 left-4 w-20 h-16 bg-yellow-200 p-2 rounded shadow-sm">
                    <div className="text-xs">Ideas</div>
                  </div>
                  <div className="absolute top-4 right-4 w-20 h-16 bg-pink-200 p-2 rounded shadow-sm">
                    <div className="text-xs">Tasks</div>
                  </div>
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-24 h-16 bg-blue-200 p-2 rounded shadow-sm">
                    <div className="text-xs">Goals</div>
                  </div>
                  
                  {/* Connecting lines */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line x1="64" y1="52" x2="200" y2="52" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />
                    <line x1="132" y1="68" x2="132" y2="180" stroke="#94a3b8" strokeWidth="2" strokeDasharray="5,5" />
                  </svg>
                </div>
              </div>
            </div>
          )
        };

      default:
        return {
          title: 'Get time back with an AI assistant',
          description: 'Make more time for work that energizes you with AI Companion.',
          buttonText: 'Learn more',
          icon: Sparkles,
          mockupContent: <div></div>
        };
    }
  };

  const content = getContent();
  const IconComponent = content.icon;

  return (
    <main className="flex-1 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Interface Screenshot */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              {/* Browser window mockup */}
              <div className="bg-gray-800 rounded-t-lg p-3">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>
              
              {/* Main interface */}
              {content.mockupContent}
            </div>
          </div>

          {/* Right side - Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="flex items-center space-x-3">
              <IconComponent className="w-8 h-8 text-blue-600" />
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                {content.title}
              </h1>
            </div>
            
            <div>
              <p className="text-lg text-gray-600 leading-relaxed">
                {content.description}
              </p>
            </div>

            <div>
              <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl">
                {content.buttonText}
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default TabContent;