import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { AITools } from './components/AITools';
import { Pricing } from './components/Pricing';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { ResumeOptimizer } from './components/ResumeOptimizer';
import { InterviewSimulator } from './components/InterviewSimulator';
import { JobFinder } from './components/JobFinder';
import { ProfileAnalyzer } from './components/ProfileAnalyzer';
import { LoginModal } from './components/LoginModal';
import { SignUpModal } from './components/SignUpModal';
import { Blog } from './components/Blog';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Profile } from './components/Profile';
import { View, ModalView, User, InterviewSession } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [currentView, setCurrentView] = useState<View>('home');
  const [modalView, setModalView] = useState<ModalView>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User>({
    fullName: 'Alex Doe',
    email: '',
    profilePic: 'https://picsum.photos/seed/profile/200/200',
    pastInterviews: [
      { id: '1', jobRole: 'Frontend Developer', date: '2023-10-25' },
      { id: '2', jobRole: 'Product Manager', date: '2023-10-20' },
      { id: '3', jobRole: 'UX Designer', date: '2023-10-15' },
    ],
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);
  
  // Close modal on escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalView(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleLogin = (email: string) => {
    setIsLoggedIn(true);
    setUser(prevUser => ({...prevUser, email}));
    setModalView(null);
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(prevUser => ({...prevUser, email: ''}));
    setCurrentView('home');
  };

  const handleInterviewComplete = (jobRole: string) => {
    if (!isLoggedIn) {
      alert("Please log in to save your interview session.");
      setCurrentView('home');
      return;
    }
    const newSession: InterviewSession = {
      id: new Date().toISOString(),
      jobRole,
      date: new Date().toLocaleDateString('en-CA'), // YYYY-MM-DD
    };
    setUser(prevUser => ({
      ...prevUser,
      pastInterviews: [newSession, ...prevUser.pastInterviews],
    }));
    setCurrentView('profile');
  };

  const renderView = () => {
    switch (currentView) {
      case 'resumeOptimizer': return <ResumeOptimizer />;
      case 'interviewSimulator': return <InterviewSimulator onInterviewComplete={handleInterviewComplete} />;
      case 'jobFinder': return <JobFinder />;
      case 'profileAnalyzer': return <ProfileAnalyzer />;
      case 'pricing': return <Pricing />;
      case 'blog': return <Blog />;
      case 'about': return <About />;
      case 'contact': return <Contact />;
      case 'profile': return isLoggedIn ? <Profile user={user} setUser={setUser} /> : null;
      case 'home':
      default:
        return (
          <>
            <Hero setCurrentView={setCurrentView} />
            <Features />
            <HowItWorks />
            <AITools setCurrentView={setCurrentView} />
            <Pricing />
            <Testimonials />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-base-100 dark:bg-dark-base-100 overflow-x-hidden">
      <Header 
        theme={theme} 
        toggleTheme={toggleTheme} 
        setCurrentView={setCurrentView}
        currentView={currentView}
        setModalView={setModalView}
        isLoggedIn={isLoggedIn}
        handleLogout={handleLogout}
      />
      <main>
        {renderView()}
      </main>
      <Footer setCurrentView={setCurrentView}/>
      {modalView === 'login' && <LoginModal onClose={() => setModalView(null)} onLogin={handleLogin} setModalView={setModalView} />}
      {modalView === 'signup' && <SignUpModal onClose={() => setModalView(null)} onSignUp={handleLogin} setModalView={setModalView} />}
    </div>
  );
};

export default App;