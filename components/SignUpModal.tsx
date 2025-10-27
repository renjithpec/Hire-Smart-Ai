import React, { useState } from 'react';
import type { ModalView } from '../types';

interface SignUpModalProps {
  onClose: () => void;
  onSignUp: (email: string) => void;
  setModalView: React.Dispatch<React.SetStateAction<ModalView>>;
}

export const SignUpModal: React.FC<SignUpModalProps> = ({ onClose, onSignUp, setModalView }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would validate and create a new user here.
    // For this simulation, we'll just log the user in.
    if (password !== confirmPassword) {
        alert("Passwords don't match!");
        return;
    }
    onSignUp(email);
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center animate-fade-in-up" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="signup-title"
    >
      <div 
        className="bg-base-100 dark:bg-dark-base-100 rounded-2xl shadow-xl p-8 w-full max-w-md m-4"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 id="signup-title" className="text-2xl font-bold">Create Account</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-base-200 dark:hover:bg-dark-base-200" aria-label="Close sign up modal">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <form onSubmit={handleSignUp} className="space-y-4">
          <div>
            <label htmlFor="signup-email" className="block text-sm font-medium mb-1">Email Address</label>
            <input 
              type="email" 
              id="signup-email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
              required
            />
          </div>
          <div>
            <label htmlFor="signup-password"className="block text-sm font-medium mb-1">Password</label>
            <input 
              type="password" 
              id="signup-password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
              required
            />
          </div>
           <div>
            <label htmlFor="confirm-password"className="block text-sm font-medium mb-1">Confirm Password</label>
            <input 
              type="password" 
              id="confirm-password" 
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
              required
            />
          </div>
          <button type="submit" className="w-full py-3 text-lg font-semibold text-white bg-primary rounded-full shadow-lg hover:bg-primary-dark transition-all duration-300">
            Sign Up
          </button>
        </form>
        <p className="text-center mt-6 text-sm">
          Already have an account?{' '}
          <button onClick={() => setModalView('login')} className="font-semibold text-primary hover:underline">Login</button>
        </p>
      </div>
    </div>
  );
};
