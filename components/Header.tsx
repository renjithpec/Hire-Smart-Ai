import React, { useState, useEffect } from 'react';
import type { View, ModalView } from '../types';

interface HeaderProps {
  theme: string;
  toggleTheme: () => void;
  setCurrentView: React.Dispatch<React.SetStateAction<View>>;
  currentView: View;
  setModalView: React.Dispatch<React.SetStateAction<ModalView>>;
  isLoggedIn: boolean;
  handleLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme, setCurrentView, currentView, setModalView, isLoggedIn, handleLogout }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const navLinks: { name: string; view: View }[] = [
      { name: 'Features', view: 'home' }, // Assuming features are on the home page
      { name: 'Pricing', view: 'pricing' },
      { name: 'Blog', view: 'blog' },
      { name: 'About', view: 'about' },
      { name: 'Contact', view: 'contact' }
  ];

  const handleNavClick = (view: View) => {
    setCurrentView(view);
    setIsMenuOpen(false);
    if(view === 'home'){
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-base-100/80 dark:bg-dark-base-100/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <button onClick={() => handleNavClick('home')} className="flex items-center space-x-2">
                <svg className="h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                <span className="text-xl font-bold text-base-content dark:text-dark-base-content">HireSmart AI Pro</span>
            </button>
          </div>
          
          <nav className="hidden md:flex md:items-center md:space-x-8">
            {navLinks.map(link => (
                <button key={link.name} onClick={() => handleNavClick(link.view)} className={`transition-colors ${currentView === link.view ? 'text-primary dark:text-primary-light' : 'text-base-content/80 dark:text-dark-base-content/80 hover:text-primary dark:hover:text-primary-light'}`}>{link.name}</button>
            ))}
          </nav>

          <div className="flex items-center space-x-3">
             <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-base-200 dark:hover:bg-dark-base-200 transition-colors">
                {theme === 'light' ? 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg> : 
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
             </button>
             <div className="hidden sm:flex items-center space-x-3">
                {isLoggedIn ? (
                    <>
                        <button onClick={() => setCurrentView('profile')} className="p-2 rounded-full hover:bg-base-200 dark:hover:bg-dark-base-200 transition-colors" aria-label="View Profile">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </button>
                        <button onClick={handleLogout} className="px-4 py-2 rounded-lg text-base font-medium bg-red-500 text-white hover:bg-red-600 shadow-md hover:shadow-lg transition-all">Logout</button>
                    </>
                ) : (
                    <>
                        <button onClick={() => setModalView('login')} className="px-4 py-2 rounded-lg text-base font-medium hover:bg-base-200 dark:hover:bg-dark-base-200 transition-colors">Login</button>
                        <button onClick={() => setModalView('signup')} className="px-4 py-2 rounded-lg text-base font-medium bg-primary text-white hover:bg-primary-dark shadow-md hover:shadow-lg transition-all">Sign Up</button>
                    </>
                )}
             </div>
             <div className="md:hidden">
                 <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md hover:bg-base-200 dark:hover:bg-dark-base-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
                 </button>
             </div>
          </div>
        </div>
        {isMenuOpen && (
            <div className="md:hidden pb-4">
                 <nav className="flex flex-col space-y-2">
                    {navLinks.map(link => (
                        <button key={link.name} onClick={() => handleNavClick(link.view)} className={`block px-3 py-2 rounded-md text-base font-medium text-left ${currentView === link.view ? 'bg-base-200 dark:bg-dark-base-200 text-primary dark:text-primary-light' : 'text-base-content dark:text-dark-base-content hover:bg-base-200 dark:hover:bg-dark-base-200'}`}>{link.name}</button>
                    ))}
                    <div className="border-t border-base-300 dark:border-dark-base-300 pt-4 flex flex-col space-y-2">
                        {isLoggedIn ? (
                            <>
                             <button onClick={() => { setCurrentView('profile'); setIsMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-md hover:bg-base-200 dark:hover:bg-dark-base-200">My Profile</button>
                             <button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-md bg-red-500 text-white hover:bg-red-600">Logout</button>
                            </>
                        ) : (
                            <>
                                <button onClick={() => { setModalView('login'); setIsMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-md hover:bg-base-200 dark:hover:bg-dark-base-200">Login</button>
                                <button onClick={() => { setModalView('signup'); setIsMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-md bg-primary text-white hover:bg-primary-dark">Sign Up</button>
                            </>
                        )}
                    </div>
                 </nav>
            </div>
        )}
      </div>
    </header>
  );
};