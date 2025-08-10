import React, { useState, useRef } from 'react';
import { Video, MessageCircle, Phone, Mail, Calendar, FileText, Presentation as PresentationChart, Play, CheckSquare, Settings, Users, Grid3x3, Monitor, CreditCard, ChevronLeft, ChevronRight } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  icon: React.ReactNode;
  category: 'workplace' | 'business';
}

const products: Product[] = [
  { id: '1', name: 'Meetings', icon: <Video size={32} />, category: 'workplace' },
  { id: '2', name: 'Team Chat', icon: <MessageCircle size={32} />, category: 'workplace' },
  { id: '3', name: 'Phone', icon: <Phone size={32} />, category: 'workplace' },
  { id: '4', name: 'Mail and Calendar', icon: <Mail size={32} />, category: 'workplace' },
  { id: '5', name: 'Scheduler', icon: <Calendar size={32} />, category: 'workplace' },
  { id: '6', name: 'Docs', icon: <FileText size={32} />, category: 'workplace' },
  { id: '7', name: 'Whiteboard', icon: <PresentationChart size={32} />, category: 'workplace' },
  { id: '8', name: 'Clips', icon: <Play size={32} />, category: 'workplace' },
  { id: '9', name: 'Tasks', icon: <CheckSquare size={32} />, category: 'workplace' },
  { id: '10', name: 'Workflow Automation', icon: <Settings size={32} />, category: 'workplace' },
  { id: '11', name: 'Rooms', icon: <Users size={32} />, category: 'workplace' },
  { id: '12', name: 'Workspace Reservation', icon: <Grid3x3 size={32} />, category: 'workplace' },
  { id: '13', name: 'Digital Signage', icon: <Monitor size={32} />, category: 'workplace' },
  { id: '14', name: 'Visitor Management', icon: <CreditCard size={32} />, category: 'workplace' },
];

function App() {
  const [activeCategory, setActiveCategory] = useState<'workplace' | 'business'>('workplace');
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredProducts = products.filter(product => product.category === activeCategory);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320; // Width of 3-4 items
      const newScrollLeft = scrollRef.current.scrollLeft + (direction === 'right' ? scrollAmount : -scrollAmount);
      scrollRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className=" bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Explore all products
          </h1>
          
          {/* Category Toggle */}
          <div className="inline-flex rounded-full bg-gray-200 p-1 shadow-lg">
            <button
              onClick={() => setActiveCategory('workplace')}
              className={`px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeCategory === 'workplace'
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Zoom Workplace
            </button>
            <button
              onClick={() => setActiveCategory('business')}
              className={`px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
                activeCategory === 'business'
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              Business Services
            </button>
          </div>
        </div>

        {/* Products Carousel */}
        <div className="relative">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-all duration-200 hover:shadow-xl group"
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} className="text-gray-600 group-hover:text-gray-900" />
          </button>

          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-all duration-200 hover:shadow-xl group"
            aria-label="Scroll right"
          >
            <ChevronRight size={24} className="text-gray-600 group-hover:text-gray-900" />
          </button>

          {/* Products Container */}
          <div className="overflow-hidden px-12">
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="flex-none group animate-fade-in"
                  style={{ 
                    animationDelay: `${index * 0.1}s`,
                    animationFillMode: 'both'
                  }}
                >
                  <div className="flex flex-col items-center w-28 cursor-pointer">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-xl transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-50 mb-3">
                      <div className="text-blue-600 group-hover:text-blue-700 transition-colors duration-300">
                        {product.icon}
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gray-700 text-center leading-tight group-hover:text-gray-900 transition-colors duration-300">
                      {product.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Business Services Message */}
        {activeCategory === 'business' && (
          <div className="text-center mt-16 animate-fade-in">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
                <div className=' gap-4 w-16 h-16  flex items-center justify-center mx-auto mb-4'>
              <div className="">
                <Settings size={32} className="text-blue-600 bg-blue-100 rounded-full" />
                <p>bonsoir</p>
              </div>
              <div className="bg-blue-100 rounded-full">
                <Settings size={32} className="text-blue-600" />
                <p>bonjour</p>
                
              </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Business Services
              </h3>
              <p className="text-gray-600">
                Enterprise solutions and professional services coming soon.
              </p>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        
        .animate-fade-in {
          opacity: 0;
          animation: fadeIn 0.6s ease-out forwards;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

export default App;