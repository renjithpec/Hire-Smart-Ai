import React, { useState, useEffect, useRef } from 'react';
import type { Message } from '../types';
import { streamInterview } from '../services/geminiService';

interface InterviewSimulatorProps {
  onInterviewComplete: (jobRole: string) => void;
}

export const InterviewSimulator: React.FC<InterviewSimulatorProps> = ({ onInterviewComplete }) => {
  const [jobRole, setJobRole] = useState('Software Engineer');
  const [messages, setMessages] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [isInterviewStarted, setIsInterviewStarted] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [resumeContext, setResumeContext] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setResumeContext(e.target?.result as string);
        setFileName(file.name);
      };
      reader.readAsText(file);
    }
  };

  const startInterview = async () => {
    setIsInterviewStarted(true);
    setIsAiTyping(true);
    setMessages([{ sender: 'ai', text: '' }]);
    
    try {
      const history = [{role: 'user', parts: [{text: `Start the interview for a ${jobRole} role.`}]}];
      const stream = streamInterview(jobRole, history, resumeContext);
      for await (const chunk of stream) {
        setMessages(prev => [{ sender: 'ai', text: prev[0].text + chunk }]);
      }
    } catch (error) {
      setMessages(prev => [{...prev[0], text: "Sorry, I encountered an error. Please try starting again."}]);
    } finally {
        setIsAiTyping(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isAiTyping) return;

    const newMessages: Message[] = [...messages, { sender: 'user', text: userInput }];
    setMessages(newMessages);
    setUserInput('');
    setIsAiTyping(true);

    const aiMessageIndex = newMessages.length;
    setMessages(prev => [...prev, { sender: 'ai', text: '' }]);
    
    try {
      const chatHistory = newMessages.map(m => ({
          role: m.sender === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
      }));
      const stream = streamInterview(jobRole, chatHistory, resumeContext);
      for await (const chunk of stream) {
        setMessages(prev => {
            const updatedMessages = [...prev];
            updatedMessages[aiMessageIndex] = { ...updatedMessages[aiMessageIndex], text: updatedMessages[aiMessageIndex].text + chunk };
            return updatedMessages;
        })
      }
    } catch (error) {
       setMessages(prev => {
            const updatedMessages = [...prev];
            updatedMessages[aiMessageIndex] = { ...updatedMessages[aiMessageIndex], text: "My apologies, I had an issue. Could you repeat that?" };
            return updatedMessages;
        })
    } finally {
      setIsAiTyping(false);
    }
  };

  return (
    <div className="py-16 bg-base-100 dark:bg-dark-base-100 animate-fade-in-up">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {!isInterviewStarted ? (
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-4xl font-extrabold text-primary dark:text-primary-light">AI Interview Simulator</h1>
            <p className="mt-4 text-lg text-base-content/80 dark:text-dark-base-content/80">
              Practice your interview skills with our AI. Enter a job role to begin.
            </p>
            <div className="mt-8 space-y-4">
              <div>
                <label htmlFor="jobRoleInput" className="block text-sm font-medium mb-1">Job Role</label>
                <input
                  id="jobRoleInput"
                  type="text"
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  placeholder="e.g., Product Manager"
                  className="w-full max-w-sm p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
                />
              </div>
              <div>
                  <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                      accept=".txt,.md"
                  />
                  <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 text-base font-semibold text-primary dark:text-primary-light bg-base-200 dark:bg-dark-base-200 border border-primary/50 dark:border-primary-light/50 rounded-full shadow-sm hover:bg-primary/5 transition-all duration-300"
                  >
                      Upload Resume for Context (Optional)
                  </button>
                  {fileName && <p className="text-sm mt-2 text-base-content/70 dark:text-dark-base-content/70">Uploaded: {fileName}</p>}
              </div>
            </div>
            <button
              onClick={startInterview}
              className="mt-6 px-8 py-3 text-lg font-semibold text-white bg-primary rounded-full shadow-lg hover:bg-primary-dark transition-all duration-300 transform hover:scale-105"
            >
              Start Interview
            </button>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto bg-base-200 dark:bg-dark-base-200 rounded-2xl shadow-xl overflow-hidden flex flex-col h-[75vh]">
            <div className="p-4 border-b border-base-300 dark:border-dark-base-300 flex justify-between items-center">
                <h2 className="text-xl font-bold">Interview for {jobRole}</h2>
                <button
                    onClick={() => onInterviewComplete(jobRole)}
                    className="px-3 py-1 text-sm font-semibold text-red-600 bg-red-100 hover:bg-red-200 rounded-full transition-colors"
                >
                    End Interview
                </button>
            </div>
            <div className="flex-1 p-6 space-y-4 overflow-y-auto">
              {messages.map((msg, index) => (
                <div key={index} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0">AI</div>}
                  <div className={`max-w-md p-3 rounded-2xl ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-base-100 dark:bg-dark-base-100 rounded-bl-none'}`}>
                    <p>{msg.text}</p>
                  </div>
                </div>
              ))}
              {isAiTyping && messages[messages.length-1].sender === 'user' && (
                <div className="flex items-end gap-3 justify-start">
                   <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0">AI</div>
                   <div className="p-3 bg-base-100 dark:bg-dark-base-100 rounded-2xl rounded-bl-none">
                        <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-base-300 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                            <div className="w-2 h-2 bg-base-300 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-base-300 rounded-full animate-bounce"></div>
                        </div>
                   </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            <form onSubmit={handleSendMessage} className="p-4 border-t border-base-300 dark:border-dark-base-300 flex items-center gap-4">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Type your answer..."
                className="flex-1 p-3 border border-base-300 dark:border-dark-base-300 rounded-full bg-base-100 dark:bg-dark-base-100 focus:ring-2 focus:ring-primary focus:outline-none transition"
                disabled={isAiTyping}
              />
              <button type="submit" className="p-3 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors disabled:bg-primary/50" disabled={isAiTyping || !userInput.trim()}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};