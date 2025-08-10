import React, { useState, useRef, useEffect } from "react";
import {
  ChevronDown,Search,Menu,
  Video,
  MessageSquare,
  Phone,
  Mail,
  Calendar,
  FileText,
  PenTool,
  Film,
  CheckSquare,
  Workflow,
  Users,
  MapPin,
  Monitor,
  UserCheck,
  Sparkles,
  Building,
} from "lucide-react";

interface DropdownItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
}

const Navbar = () => {
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMeetOpen, setIsMeetOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsProductsOpen(false);
        setIsMeetOpen(false);
        setIsAIOpen(false);
        setIsSolutionsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const productItems: DropdownItem[] = [
    {
      title: "Meetings",
      description: "Video conferencing for teams",
      icon: <Video className="w-5 h-5 text-blue-600" />,
      category: "Communication",
    },
    {
      title: "Team Chat",
      description: "Seamless instant messaging",
      icon: <MessageSquare className="w-5 h-5 text-blue-600" />,
      category: "Communication",
    },
    {
      title: "Phone",
      description: "Cloud-based phone system",
      icon: <Phone className="w-5 h-5 text-blue-600" />,
      category: "Communication",
    },
    {
      title: "Mail & Calendar",
      description: "Email and calendar all-in-one",
      icon: <Mail className="w-5 h-5 text-blue-600" />,
      category: "Communication",
    },
    {
      title: "Scheduler",
      description: "Appointment scheduling",
      icon: <Calendar className="w-5 h-5 text-blue-600" />,
      category: "Communication",
    },
    {
      title: "Docs",
      description: "AI-first collaborative docs",
      icon: <FileText className="w-5 h-5 text-orange-600" />,
      category: "Productivity",
    },
    {
      title: "Whiteboard",
      description: "Visual collaboration with online whiteboards",
      icon: <PenTool className="w-5 h-5 text-orange-600" />,
      category: "Productivity",
    },
    {
      title: "Clips",
      description: "Video messages and screen recordings",
      icon: <Film className="w-5 h-5 text-orange-600" />,
      category: "Productivity",
    },
    {
      title: "Tasks",
      description: "Prioritization list",
      icon: <CheckSquare className="w-5 h-5 text-orange-600" />,
      category: "Productivity",
    },
    {
      title: "Workflow Automation",
      description: "Automate your workflows",
      icon: <Workflow className="w-5 h-5 text-orange-600" />,
      category: "Productivity",
    },
    {
      title: "Rooms",
      description: "In-person and hybrid meetings",
      icon: <Users className="w-5 h-5 text-green-600" />,
      category: "Spaces",
    },
    {
      title: "Workspace Reservation",
      description: "Flexible workspace reservation",
      icon: <MapPin className="w-5 h-5 text-green-600" />,
      category: "Spaces",
    },
    {
      title: "Digital Signage",
      description: "Interactive content for your office",
      icon: <Monitor className="w-5 h-5 text-green-600" />,
      category: "Spaces",
    },
    {
      title: "Visitor Management",
      description: "Secure guest invitation and registration",
      icon: <UserCheck className="w-5 h-5 text-green-600" />,
      category: "Spaces",
    },
    {
      title: "Workvivo",
      description: "Community-led internal comms platform",
      icon: <Building className="w-5 h-5 text-purple-600" />,
      category: "Employee Engagement",
    },
  ];

  const meetItems = [
    { title: "Join a Meeting", description: "Join via web browser or app" },
    { title: "Host a Meeting", description: "Start an instant meeting" },
    { title: "Schedule a Meeting", description: "Plan your next meeting" },
    { title: "Webinars", description: "Large-scale broadcasting" },
    { title: "Events", description: "Virtual event platform" },
  ];

  const aiItems = [
    {
      title: "Zoom AI Companion",
      description: "Your AI-powered meeting assistant",
    },
    {
      title: "AI Meeting Summaries",
      description: "Get smart recap of your meetings",
    },
    {
      title: "AI-Generated Content",
      description: "Create content with AI assistance",
    },
    {
      title: "Smart Recordings",
      description: "AI-enhanced meeting recordings",
    },
  ];

  const solutionsItems = [
    {
      title: "Small and Medium Business",
      description: "Solutions for growing teams",
    },
    {
      title: "Enterprise",
      description: "Advanced features for large organizations",
    },
    { title: "Education", description: "Learning and teaching solutions" },
    { title: "Healthcare", description: "HIPAA-compliant communication" },
    { title: "Government", description: "Secure government communications" },
  ];

  const groupedProducts = productItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, DropdownItem[]>);

  const CategoryIcon = ({ category }: { category: string }) => {
    const iconMap: Record<string, React.ReactNode> = {
      Communication: <MessageSquare className="w-5 h-5 text-blue-600" />,
      Productivity: <Sparkles className="w-5 h-5 text-orange-600" />,
      Spaces: <Building className="w-5 h-5 text-green-600" />,
      "Employee Engagement": <Users className="w-5 h-5 text-purple-600" />,
    };
    return <div>{iconMap[category] || <div className="w-5 h-5" />}</div>;
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="text-2xl font-bold text-blue-600">Herro</div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="hidden md:block">
            <div
              className="ml-10 flex items-baseline space-x-8"
              ref={dropdownRef}
            >
              {/* Products Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setIsProductsOpen(!isProductsOpen);
                    setIsMeetOpen(false);
                    setIsAIOpen(false);
                    setIsSolutionsOpen(false);
                  }}
                  className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Products
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform ${
                      isProductsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isProductsOpen && (
                  <div className="absolute top-full left-0 mt-2 w-[900px] bg-white rounded-lg shadow-xl border border-gray-200 p-6 -translate-x-32">
                    <div className="flex">
                      {/* Left Section - Zoom Workplace */}
                      <div className="w-1/2 pr-6 border-r border-gray-100">
                        <div className="mb-6">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Zoom Workplace
                          </h3>
                          <p className="text-sm text-gray-600 mb-4">
                            Collaboration tools in an AI-first work platform.
                            <a
                              href="#"
                              className="text-blue-600 hover:text-blue-700 ml-1"
                            >
                              Learn More
                            </a>
                          </p>
                        </div>

                        {Object.entries(groupedProducts)
                          .filter(([category]) =>
                            ["Communication", "Productivity"].includes(category)
                          )
                          .map(([category, items]) => (
                            <div key={category} className="mb-6">
                              <div className="flex items-center mb-3">
                                <CategoryIcon category={category} />
                                <h4 className="ml-2 text-sm font-medium text-gray-500 uppercase tracking-wider">
                                  {category}
                                </h4>
                              </div>
                              <div className="grid grid-cols-1 gap-2">
                                {items.map((item, index) => (
                                  <a
                                    key={index}
                                    href="#"
                                    className="flex items-start p-2 rounded-md hover:bg-gray-50 transition-colors group"
                                  >
                                    <div className="mr-3 mt-1">{item.icon}</div>
                                    <div>
                                      <div className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                                        {item.title}
                                      </div>
                                      <div className="text-xs text-gray-500">
                                        {item.description}
                                      </div>
                                    </div>
                                  </a>
                                ))}
                              </div>
                            </div>
                          ))}
                      </div>

                      {/* Right Section - Business Services */}
                      <div className="w-1/2 pl-6">
                        <div className="mb-6">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Business Services
                          </h3>
                          <p className="text-sm text-gray-600 mb-4">
                            Deliver personalized and seamless customer
                            experiences.
                            <a
                              href="#"
                              className="text-blue-600 hover:text-blue-700 ml-1"
                            >
                              Learn more
                            </a>
                          </p>
                        </div>

                        {Object.entries(groupedProducts)
                          .filter(([category]) =>
                            ["Spaces", "Employee Engagement"].includes(category)
                          )
                          .map(([category, items]) => (
                            <div key={category} className="mb-6">
                              <div className="flex items-center mb-3">
                                <CategoryIcon category={category} />
                                <h4 className="ml-2 text-sm font-medium text-gray-500 uppercase tracking-wider">
                                  {category}
                                </h4>
                              </div>
                              <div className="grid grid-cols-1 gap-2">
                                {items.map((item, index) => (
                                  <a
                                    key={index}
                                    href="#"
                                    className="flex items-start p-2 rounded-md hover:bg-gray-50 transition-colors group"
                                  >
                                    <div className="mr-3 mt-1">{item.icon}</div>
                                    <div>
                                      <div className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
                                        {item.title}
                                      </div>
                                      <div className="text-xs text-gray-500">
                                        {item.description}
                                      </div>
                                    </div>
                                  </a>
                                ))}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* AI Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setIsAIOpen(!isAIOpen);
                    setIsProductsOpen(false);
                    setIsMeetOpen(false);
                    setIsSolutionsOpen(false);
                  }}
                  className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
                >
                  <Sparkles className="w-4 h-4 mr-1" />
                  AI
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform ${
                      isAIOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isAIOpen && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4">
                    {aiItems.map((item, index) => (
                      <a
                        key={index}
                        href="#"
                        className="block p-3 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          {item.title}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {item.description}
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Solutions Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setIsSolutionsOpen(!isSolutionsOpen);
                    setIsProductsOpen(false);
                    setIsMeetOpen(false);
                    setIsAIOpen(false);
                  }}
                  className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Solutions
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform ${
                      isSolutionsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isSolutionsOpen && (
                  <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 p-4">
                    {solutionsItems.map((item, index) => (
                      <a
                        key={index}
                        href="#"
                        className="block p-3 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          {item.title}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {item.description}
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Pricing */}
              <a
                href="#"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                Pricing
              </a>
            </div>
          </div>

          {/* Right Side Menu */}
          <div className="hidden md:block">
            <div className="ml-4 flex items-center space-x-4">
              {/* Search */}
              <button className="text-gray-500 hover:text-gray-700 p-2">
                <Search className="h-5 w-5" />
              </button>

              {/* Meet Dropdown */}
              <div className="relative">
                <button
                  onClick={() => {
                    setIsMeetOpen(!isMeetOpen);
                    setIsProductsOpen(false);
                    setIsAIOpen(false);
                    setIsSolutionsOpen(false);
                  }}
                  className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
                >
                  Meet
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-transform ${
                      isMeetOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isMeetOpen && (
                  <div className="absolute top-full right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 p-4">
                    {meetItems.map((item, index) => (
                      <a
                        key={index}
                        href="#"
                        className="block p-2 rounded-md hover:bg-gray-50 transition-colors"
                      >
                        <div className="text-sm font-medium text-gray-900">
                          {item.title}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {item.description}
                        </div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Navigation Links */}
              <a
                href="#"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                Sign In
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                Support
              </a>
              <a
                href="#"
                className="text-gray-700 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                Contact Sales
              </a>

              {/* Sign Up Button */}
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Sign Up Free
              </button>

              {/* Menu Icon */}
              <button className="text-gray-500 hover:text-gray-700 p-2">
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="text-gray-500 hover:text-gray-700 p-2">
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
