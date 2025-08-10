import React, { useState } from 'react';

interface Story {
  id: number;
  company: string;
  logo: string;
  title: string;
  quote: string;
  author: string;
  position: string;
  image: string;
}

const stories: Story[] = [
  {
    id: 1,
    company: 'Flex',
    logo: 'flex',
    title: 'Flex employees use Zoom to communicate globally',
    quote: 'Communication across our teams is important – it requires a high degree of collaboration and alignment for us to be successful. All of this collaboration and coordination is enabled by the Zoom platform.',
    author: 'Diofanto Rosales',
    position: 'Vice President, Digital Workplace and IT Infrastructure',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 2,
    company: 'VentureHR',
    logo: 'ventureHR',
    title: 'VentureHR streamlines recruitment with Zoom',
    quote: 'Zoom has revolutionized our recruitment process. We can now conduct seamless interviews with candidates worldwide, making our hiring process more efficient and inclusive.',
    author: 'Sarah Mitchell',
    position: 'Chief People Officer',
    image: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 3,
    company: 'TechCorp',
    logo: 'techcorp',
    title: 'TechCorp enhances team collaboration',
    quote: 'The integration of Zoom into our daily workflows has significantly improved our team productivity. Remote collaboration feels as natural as being in the same room.',
    author: 'Michael Chen',
    position: 'Director of Operations',
    image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 4,
    company: 'Capital One',
    logo: 'capitalOne',
    title: 'Capital One transforms customer service',
    quote: 'Zoom enables us to provide personalized customer service at scale. Our virtual consultations have improved customer satisfaction by 40%.',
    author: 'Jennifer Rodriguez',
    position: 'VP of Customer Experience',
    image: 'https://images.pexels.com/photos/1181715/pexels-photo-1181715.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 5,
    company: 'InnovateX',
    logo: 'innovatex',
    title: 'InnovateX accelerates product development',
    quote: 'Cross-functional collaboration is key to our innovation process. Zoom meetings help us bring together diverse teams to create breakthrough products.',
    author: 'David Park',
    position: 'Head of Product Development',
    image: 'https://images.pexels.com/photos/1181414/pexels-photo-1181414.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    id: 6,
    company: 'GOOD',
    logo: 'good',
    title: 'GOOD expands global impact through Zoom',
    quote: 'Our mission requires connecting with communities worldwide. Zoom enables us to scale our impact and reach more people who need our services.',
    author: 'Emma Thompson',
    position: 'Global Programs Director',
    image: 'https://images.pexels.com/photos/1181721/pexels-photo-1181721.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
];

const CustomerSuccessStories: React.FC = () => {
  const [activeStory, setActiveStory] = useState<Story>(stories[0]);

  const renderLogo = (logo: string, company: string, isActive: boolean) => {
    const baseClasses = `w-full h-20 bg-white rounded-xl border-2 transition-all duration-300 flex items-center justify-center cursor-pointer hover:shadow-md hover:scale-105 ${
      isActive ? 'border-blue-500 shadow-lg' : 'border-gray-200'
    }`;

    switch (logo) {
      case 'flex':
        return (
          <div className={baseClasses}>
            <span className="text-3xl font-bold text-gray-800">flex</span>
          </div>
        );
      case 'ventureHR':
        return (
          <div className={baseClasses}>
            <span className="text-lg font-semibold text-gray-700">VentureHR</span>
          </div>
        );
      case 'techcorp':
        return (
          <div className={baseClasses}>
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">TC</span>
            </div>
          </div>
        );
      case 'capitalOne':
        return (
          <div className={baseClasses}>
            <span className="text-lg font-bold text-gray-800">CapitalOne</span>
          </div>
        );
      case 'innovatex':
        return (
          <div className={baseClasses}>
            <div className="w-12 h-12 bg-gradient-to-r from-gray-800 to-black rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xs">IX</span>
            </div>
          </div>
        );
      case 'good':
        return (
          <div className={baseClasses}>
            <span className="text-2xl font-bold text-gray-800 tracking-wider">GOOD</span>
          </div>
        );
      default:
        return (
          <div className={baseClasses}>
            <span className="text-lg font-semibold text-gray-700">{company}</span>
          </div>
        );
    }
  };

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Customer success stories
        </h2>
        <p className="text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Don't just take it from us: Zoom helps connect people better together in the 
          boardroom, classroom, operating room, and everywhere in between.
        </p>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Image Section */}
        <div className="lg:col-span-4 order-2 lg:order-1">
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src={activeStory.image}
              alt={`${activeStory.author} from ${activeStory.company}`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
            {activeStory.title}
          </h3>
          
          <blockquote className="text-lg md:text-xl text-gray-700 leading-relaxed italic">
            "{activeStory.quote}"
          </blockquote>
          
          <div className="space-y-2">
            <p className="font-semibold text-gray-900">- {activeStory.author}</p>
            <p className="text-gray-600">{activeStory.position}</p>
          </div>
          
          <button className="inline-flex items-center px-6 py-3 border-2 border-blue-500 text-blue-500 font-semibold rounded-full hover:bg-blue-500 hover:text-white transition-all duration-300 mt-6">
            Explore the story
          </button>
        </div>

        {/* Company Logos Grid */}
        <div className="lg:col-span-3 order-3">
          <div className="grid grid-cols-2 gap-4">
            {stories.map((story) => (
              <button
                key={story.id}
                onClick={() => setActiveStory(story)}
                className="transform transition-all duration-200"
              >
                {renderLogo(story.logo, story.company, activeStory.id === story.id)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomerSuccessStories;