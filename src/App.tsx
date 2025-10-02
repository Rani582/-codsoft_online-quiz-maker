import React, { useState, useEffect } from 'react';
import { HomePage } from './components/HomePage';
import { QuizCreation } from './components/QuizCreation';
import { QuizListing } from './components/QuizListing';
import { QuizTaking } from './components/QuizTaking';
import { QuizResults } from './components/QuizResults';
import { AuthPage } from './components/AuthPage';
import { Navigation } from './components/Navigation';
import { Toaster } from './components/ui/sonner';

export type User = {
  id: string;
  username: string;
  email: string;
};

export type Question = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
};

export type Quiz = {
  id: string;
  title: string;
  description: string;
  createdBy: string;
  createdAt: string;
  questions: Question[];
};

export type QuizAttempt = {
  id: string;
  userId: string;
  quizId: string;
  answers: number[];
  score: number;
  completedAt: string;
};

type Page = 'home' | 'create' | 'browse' | 'take' | 'results' | 'auth';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedQuiz, setSelectedQuiz] = useState<Quiz | null>(null);
  const [quizAttempt, setQuizAttempt] = useState<QuizAttempt | null>(null);
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  // Mock data for demonstration
  useEffect(() => {
    const mockQuizzes: Quiz[] = [
      {
        id: '1',
        title: 'JavaScript Fundamentals',
        description: 'Test your knowledge of JavaScript basics',
        createdBy: 'demo_user',
        createdAt: '2024-01-15T10:30:00.000Z',
        questions: [
          {
            id: '1',
            question: 'What is the correct way to declare a variable in JavaScript?',
            options: ['var x = 5;', 'variable x = 5;', 'v x = 5;', 'declare x = 5;'],
            correctAnswer: 0
          },
          {
            id: '2',
            question: 'Which of the following is a JavaScript data type?',
            options: ['string', 'boolean', 'number', 'All of the above'],
            correctAnswer: 3
          }
        ]
      },
      {
        id: '2',
        title: 'React Basics',
        description: 'Learn the fundamentals of React',
        createdBy: 'demo_user',
        createdAt: '2024-01-20T14:45:00.000Z',
        questions: [
          {
            id: '3',
            question: 'What is JSX?',
            options: ['JavaScript XML', 'Java Syntax Extension', 'JSON XML', 'JavaScript Extension'],
            correctAnswer: 0
          },
          {
            id: '4',
            question: 'Which hook is used to manage state in functional components?',
            options: ['useEffect', 'useState', 'useContext', 'useReducer'],
            correctAnswer: 1
          }
        ]
      }
    ];
    setQuizzes(mockQuizzes);
  }, []);

  const handleCreateQuiz = (quiz: Omit<Quiz, 'id' | 'createdAt'>) => {
    const newQuiz: Quiz = {
      ...quiz,
      id: Date.now().toString(),
      createdAt: new Date().toISOString() // Include full timestamp for flashcard details
    };
    setQuizzes(prev => [...prev, newQuiz]);
    setCurrentPage('browse');
  };

  const handleTakeQuiz = (quiz: Quiz) => {
    setSelectedQuiz(quiz);
    setCurrentPage('take');
  };

  const handleQuizComplete = (attempt: Omit<QuizAttempt, 'id'>) => {
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: Date.now().toString()
    };
    setQuizAttempt(newAttempt);
    setCurrentPage('results');
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
  };



  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-primary rounded-full mix-blend-multiply filter blur-xl opacity-70 floating-animation"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-secondary rounded-full mix-blend-multiply filter blur-xl opacity-70 floating-animation" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-40 left-1/2 w-96 h-96 bg-gradient-tertiary rounded-full mix-blend-multiply filter blur-xl opacity-70 floating-animation" style={{animationDelay: '4s'}}></div>
        <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-gradient-warm rounded-full mix-blend-multiply filter blur-xl opacity-60 floating-animation" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-gradient-cool rounded-full mix-blend-multiply filter blur-xl opacity-60 floating-animation" style={{animationDelay: '3s'}}></div>
      </div>
      
      <div className="relative z-10">
        <Navigation 
          currentUser={currentUser} 
          onNavigate={setCurrentPage} 
          onLogout={handleLogout}
        />
        
        <main className="container mx-auto px-4 py-8">
        {currentPage === 'home' && (
          <HomePage onNavigate={setCurrentPage} currentUser={currentUser} />
        )}
        
        {currentPage === 'create' && (
          <QuizCreation 
            onCreateQuiz={handleCreateQuiz}
            currentUser={currentUser!}
          />
        )}
        
        {currentPage === 'browse' && (
          <QuizListing 
            quizzes={quizzes}
            onTakeQuiz={handleTakeQuiz}
          />
        )}
        
        {currentPage === 'take' && selectedQuiz && (
          <QuizTaking 
            quiz={selectedQuiz}
            currentUser={currentUser!}
            onComplete={handleQuizComplete}
            onBack={() => setCurrentPage('browse')}
          />
        )}
        
        {currentPage === 'results' && quizAttempt && selectedQuiz && (
          <QuizResults 
            attempt={quizAttempt}
            quiz={selectedQuiz}
            onBackToQuizzes={() => setCurrentPage('browse')}
            onRetakeQuiz={() => setCurrentPage('take')}
          />
        )}
        
        {currentPage === 'auth' && (
          <AuthPage onLogin={handleLogin} />
        )}
        </main>
      </div>
      
      <Toaster />
    </div>
  );
}