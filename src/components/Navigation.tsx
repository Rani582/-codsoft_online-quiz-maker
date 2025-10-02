import React from 'react';
import { Button } from './ui/button';
import { User, Brain, LogOut, Home, Plus, List } from 'lucide-react';
import type { User as UserType } from '../App';

type Page = 'home' | 'create' | 'browse' | 'take' | 'results' | 'auth';

interface NavigationProps {
  currentUser: UserType | null;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

export function Navigation({ currentUser, onNavigate, onLogout }: NavigationProps) {
  return (
    <nav className="border-b glass-card backdrop-blur-md border-white/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <span className="font-medium gradient-text text-xl">QuizMaster</span>
            </div>
            
            {currentUser && (
              <div className="hidden md:flex items-center space-x-4">
                <Button
                  variant="ghost"
                  onClick={() => onNavigate('home')}
                  className="flex items-center space-x-2"
                >
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => onNavigate('create')}
                  className="flex items-center space-x-2"
                >
                  <Plus className="h-4 w-4" />
                  <span>Create Quiz</span>
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => onNavigate('browse')}
                  className="flex items-center space-x-2"
                >
                  <List className="h-4 w-4" />
                  <span>Browse Quizzes</span>
                </Button>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">{currentUser.username}</span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onLogout}
                  className="flex items-center space-x-2"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>
              </>
            ) : (
              <Button onClick={() => onNavigate('auth')}>
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}