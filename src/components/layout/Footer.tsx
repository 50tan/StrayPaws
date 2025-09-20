import React from 'react';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-700 dark:bg-slate-950 text-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-teal-500 to-coral-500 rounded-2xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div className="ml-3">
                <h3 className="text-xl font-bold">StrayPaws</h3>
                <p className="text-slate-300 dark:text-slate-400 text-sm">NGO Community Platform</p>
              </div>
            </div>
            <p className="text-slate-300 dark:text-slate-400 mb-6 max-w-md">
              Connecting communities to help street dogs through QR tracking, medical care, 
              adoption services, and volunteer coordination. Every scan helps save a life.
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center text-sm text-slate-300 dark:text-slate-400">
                <Phone className="w-4 h-4 mr-2" />
                +91-7702803066
              </div>
              <div className="flex items-center text-sm text-slate-300 dark:text-slate-400">
                <Mail className="w-4 h-4 mr-2" />
                pawpatrolngo@gmail.com
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-300 dark:text-slate-400">
              <li><a href="#scan" className="hover:text-white transition-colors">Scan QR</a></li>
              <li><a href="#report" className="hover:text-white transition-colors">Report Incident</a></li>
              <li><a href="#adopt" className="hover:text-white transition-colors">Adoption</a></li>
              <li><a href="#volunteer" className="hover:text-white transition-colors">Volunteer</a></li>
              <li><a href="#feeding" className="hover:text-white transition-colors">Feeding Centres</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
           <ul className="space-y-2 text-slate-300 dark:text-slate-400">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#education" className="hover:text-white transition-colors">Educational Hub</a></li>
              <li><a href="#emergency" className="hover:text-white transition-colors">Emergency Numbers</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
       <div className="border-t border-slate-700 dark:border-slate-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
         <p className="text-slate-300 dark:text-slate-400 text-sm">
            © 2025 StrayPaws NGO. All rights reserved.
          </p>
         <div className="flex items-center mt-4 md:mt-0 text-sm text-slate-300 dark:text-slate-400">
            <MapPin className="w-4 h-4 mr-2" />
            Made with ❤️ for street dogs worldwide
          </div>
        </div>
      </div>
    </footer>
  );
};