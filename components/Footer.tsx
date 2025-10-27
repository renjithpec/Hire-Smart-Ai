import React from 'react';
import type { SetViewProps } from '../types';

export const Footer: React.FC<SetViewProps> = ({ setCurrentView }) => {
  return (
    <footer className="bg-base-200 dark:bg-dark-base-200 border-t border-base-300 dark:border-dark-base-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <button onClick={() => setCurrentView('home')} className="flex items-center space-x-2">
              <svg className="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              <span className="text-xl font-bold">HireSmart AI Pro</span>
            </button>
            <p className="mt-4 text-sm text-base-content/70 dark:text-dark-base-content/70">Your personal AI coach for resumes, interviews, and career success.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 md:col-span-3 gap-8">
            <div>
              <h4 className="font-semibold">Product</h4>
              <ul className="mt-4 space-y-2">
                <li><button onClick={() => setCurrentView('home')} className="text-sm hover:underline">Features</button></li>
                <li><button onClick={() => setCurrentView('pricing')} className="text-sm hover:underline">Pricing</button></li>
                <li><button className="text-sm hover:underline">Demo</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Company</h4>
              <ul className="mt-4 space-y-2">
                <li><button onClick={() => setCurrentView('about')} className="text-sm hover:underline">About Us</button></li>
                <li><button onClick={() => setCurrentView('blog')} className="text-sm hover:underline">Blog</button></li>
                <li><button onClick={() => setCurrentView('contact')} className="text-sm hover:underline">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Legal</h4>
              <ul className="mt-4 space-y-2">
                <li><button className="text-sm hover:underline">Terms of Service</button></li>
                <li><button className="text-sm hover:underline">Privacy Policy</button></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-base-300 dark:border-dark-base-300 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-base-content/70 dark:text-dark-base-content/70">&copy; {new Date().getFullYear()} HireSmart AI Pro. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {/* Social Icons Placeholder */}
            <a href="#" className="text-base-content/70 hover:text-primary"><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z" /></svg></a>
            <a href="#" className="text-base-content/70 hover:text-primary"><svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19,3H5C3.89,3 3,3.89 3,5V19C3,20.1 3.9,21 5,21H19C20.1,21 21,20.1 21,19V5C21,3.89 20.1,3 19,3M8.5,18H5.5V10H8.5V18M7,8.5A1.5,1.5 0 0,1 5.5,7A1.5,1.5 0 0,1 7,5.5A1.5,1.5 0 0,1 8.5,7A1.5,1.5 0 0,1 7,8.5M18.5,18H15.5V13.25C15.5,12.03 14.67,11.25 13.5,11.25C12.33,11.25 11.5,12.03 11.5,13.25V18H8.5V10H11.5V11.25C12.09,10.45 13.11,9.75 14.25,9.75C16.67,9.75 18.5,11.53 18.5,14.25V18Z" /></svg></a>
          </div>
        </div>
      </div>
    </footer>
  );
};
