import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Plus, List, Trophy, Users, LogIn, UserPlus } from 'lucide-react';
import type { User } from '../App';

type Page = 'home' | 'create' | 'browse' | 'take' | 'results' | 'auth';

interface HomePageProps {
  onNavigate: (page: Page) => void;
  currentUser: User | null;
}

export function HomePage({ onNavigate, currentUser }: HomePageProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <h1 className="text-4xl md:text-6xl gradient-text animate-pulse">
          Welcome to QuizMaster
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto backdrop-blur-sm bg-white/10 p-6 rounded-2xl border border-white/20">
          Create engaging quizzes and test your knowledge with our easy-to-use platform. 
          Build custom quizzes or take challenges created by the community.
        </p>
        
        {/* Authentication buttons when not logged in */}
        {!currentUser && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <Button 
              onClick={() => onNavigate('auth')}
              className="bg-gradient-primary hover:bg-gradient-secondary transition-all duration-300 transform hover:scale-105 px-8 py-3"
              size="lg"
            >
              <LogIn className="h-5 w-5 mr-2" />
              Sign In
            </Button>
            <Button 
              onClick={() => onNavigate('auth')}
              variant="outline" 
              className="border-2 border-purple-300 hover:bg-gradient-tertiary hover:text-white hover:border-transparent transition-all duration-300 transform hover:scale-105 px-8 py-3"
              size="lg"
            >
              <UserPlus className="h-5 w-5 mr-2" />
              Sign Up
            </Button>
          </div>
        )}
      </div>

      {/* Action Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className={`glass-card transition-all duration-300 pulse-glow ${currentUser ? 'cursor-pointer hover:scale-105' : 'opacity-75'}`} onClick={() => currentUser ? onNavigate('create') : onNavigate('auth')}>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Plus className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="gradient-text">Create a Quiz</CardTitle>
            </div>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              {currentUser 
                ? "Build your own custom quiz with multiple-choice questions and share it with others."
                : "Sign in to create your own custom quizzes with multiple-choice questions."
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className={`w-full transition-all duration-300 ${currentUser ? 'bg-gradient-primary hover:bg-gradient-secondary transform hover:scale-105' : 'bg-gray-400 cursor-not-allowed'}`} disabled={!currentUser}>
              {currentUser ? 'Start Creating' : 'Sign In to Create'}
            </Button>
          </CardContent>
        </Card>

        <Card className={`glass-card transition-all duration-300 pulse-glow ${currentUser ? 'cursor-pointer hover:scale-105' : 'opacity-75'}`} onClick={() => currentUser ? onNavigate('browse') : onNavigate('auth')}>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gradient-tertiary rounded-lg">
                <List className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="gradient-text">Take a Quiz</CardTitle>
            </div>
            <CardDescription className="text-gray-600 dark:text-gray-300">
              {currentUser 
                ? "Browse available quizzes and test your knowledge on various topics."
                : "Sign in to browse and take quizzes on various topics."
              }
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className={`w-full border-2 transition-all duration-300 ${currentUser ? 'border-purple-300 hover:bg-gradient-tertiary hover:text-white hover:border-transparent transform hover:scale-105' : 'border-gray-300 bg-gray-100 cursor-not-allowed text-gray-500'}`} disabled={!currentUser}>
              {currentUser ? 'Browse Quizzes' : 'Sign In to Browse'}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-6 mt-16">
        <div className="text-center space-y-4 glass-card p-6 hover:scale-105 transition-all duration-300">
          <div className="mx-auto w-16 h-16 bg-gradient-warm rounded-2xl flex items-center justify-center floating-animation">
            <Plus className="h-8 w-8 text-white" />
          </div>
          <h3 className="gradient-text">Easy Quiz Creation</h3>
          <p className="text-muted-foreground text-sm backdrop-blur-sm bg-white/5 p-3 rounded-lg">
            Create quizzes with our intuitive form builder. Add questions, multiple-choice answers, and set correct responses.
          </p>
        </div>

        <div className="text-center space-y-4 glass-card p-6 hover:scale-105 transition-all duration-300">
          <div className="mx-auto w-16 h-16 bg-gradient-sunset rounded-2xl flex items-center justify-center floating-animation" style={{animationDelay: '1s'}}>
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <h3 className="gradient-text">Instant Results</h3>
          <p className="text-muted-foreground text-sm backdrop-blur-sm bg-white/5 p-3 rounded-lg">
            Get immediate feedback on your performance with detailed results and correct answer explanations.
          </p>
        </div>

        <div className="text-center space-y-4 glass-card p-6 hover:scale-105 transition-all duration-300">
          <div className="mx-auto w-16 h-16 bg-gradient-ocean rounded-2xl flex items-center justify-center floating-animation" style={{animationDelay: '2s'}}>
            <Users className="h-8 w-8 text-white" />
          </div>
          <h3 className="gradient-text">Community Driven</h3>
          <p className="text-muted-foreground text-sm backdrop-blur-sm bg-white/5 p-3 rounded-lg">
            Explore quizzes created by other users and contribute to a growing library of knowledge.
          </p>
        </div>
      </div>
    </div>
  );
}