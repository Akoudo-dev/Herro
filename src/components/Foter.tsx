import React, { useState } from 'react';
import { ChevronDown, Download } from 'lucide-react';

const Footer: React.FC = () => {
  const [languageOpen, setLanguageOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  const footerLinks = {
    about: {
      title: 'About',
      links: [
        'Zoom Blog',
        'Customers',
        'Our Team',
        'Careers',
        'Integrations',
        'Partners',
        'Investors',
        'Press',
        'Sustainability & ESG',
        'Zoom Cares'
      ]
    },
    download: {
      title: 'Download',
      links: [
        'Zoom Workplace App',
        'Zoom Rooms App',
        'Zoom Rooms Controller',
        'Browser Extension',
        'Outlook Plug-in',
        'iPhone/iPad App',
        'Android App',
        'Zoom Virtual Backgrounds'
      ]
    },
    sales: {
      title: 'Sales',
      links: [
        '1.888.799.9666',
        'Contact Sales',
        'Plans & Pricing',
        'Request a Demo',
        'Webinars and Events',
        'Zoom Experience Center'
      ]
    },
    support: {
      title: 'Support',
      links: [
        'Test Zoom',
        'Account',
        'Support Center',
        'Learning Center',
        'Technical Content Library',
        'Feedback',
        'Contact Us',
        'Accessibility',
        'Developer Support'
      ]
    }
  };

  return (
    <footer className="bg-slate-900 text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Logo and Download Center */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Download className="w-6 h-6 text-white" />
            </div>
            <div>
                
              <h3 className="text-xl font-semibold">Download Center</h3>
              <p className="text-slate-400 text-sm">Get the most out of Zoom</p>
            </div>
          </div>
        </div>

        {/* Language and Currency Selectors */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLanguageOpen(!languageOpen)}
              className="flex items-center justify-between w-full sm:w-48 px-4 py-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <span>English</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${languageOpen ? 'rotate-180' : ''}`} />
            </button>
            {languageOpen && (
              <div className="absolute top-full mt-1 w-full bg-slate-800 rounded-lg shadow-lg z-10">
                <div className="p-2">
                  <button className="w-full text-left px-3 py-2 hover:bg-slate-700 rounded">English</button>
                  <button className="w-full text-left px-3 py-2 hover:bg-slate-700 rounded">Français</button>
                  <button className="w-full text-left px-3 py-2 hover:bg-slate-700 rounded">Deutsch</button>
                </div>
              </div>
            )}
          </div>

          {/* Currency Selector */}
          <div className="relative">
            <button
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center justify-between w-full sm:w-48 px-4 py-3 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors"
            >
              <span>US Dollar $</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${currencyOpen ? 'rotate-180' : ''}`} />
            </button>
            {currencyOpen && (
              <div className="absolute top-full mt-1 w-full bg-slate-800 rounded-lg shadow-lg z-10">
                <div className="p-2">
                  <button className="w-full text-left px-3 py-2 hover:bg-slate-700 rounded">US Dollar $</button>
                  <button className="w-full text-left px-3 py-2 hover:bg-slate-700 rounded">Euro €</button>
                  <button className="w-full text-left px-3 py-2 hover:bg-slate-700 rounded">British Pound £</button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="text-lg font-semibold mb-4 text-white">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className={`text-slate-300 hover:text-white transition-colors ${
                        link === '1.888.799.9666' ? 'font-medium' : ''
                      }`}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-slate-700">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="flex flex-col sm:flex-row gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
            </div>
            <div className="text-sm text-slate-400">
              © 2025 Zoom Video Communications, Inc. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;