import React from 'react';
import { ArrowRight } from 'lucide-react';

const MainContent: React.FC = () => {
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
                    <div className="w-4 h-4 bg-white/20 rounded"></div>
                    <span>AI Companion</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Get time back with an AI assistant
              </h1>
            </div>
            
            <div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Make more time for work that energizes you with AI Companion. This assistant 
                operates in Zoom's work platform to complete tasks from note-taking to 
                agenda-making.
              </p>
            </div>

            <div>
              <button className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl">
                Learn more
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MainContent;