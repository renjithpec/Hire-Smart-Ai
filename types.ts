import type React from 'react';

export type View = 'home' | 'resumeOptimizer' | 'interviewSimulator' | 'jobFinder' | 'profileAnalyzer' | 'pricing' | 'blog' | 'about' | 'contact' | 'profile';

export type ModalView = 'login' | 'signup' | null;

export interface InterviewSession {
  id: string;
  jobRole: string;
  date: string;
}

export interface User {
  fullName: string;
  email: string;
  profilePic: string;
  pastInterviews: InterviewSession[];
}

export interface SetViewProps {
  setCurrentView: React.Dispatch<React.SetStateAction<View>>;
}

export interface Message {
  sender: 'user' | 'ai';
  text: string;
}