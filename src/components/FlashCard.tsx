import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { RotateCcw, Calendar, User, Clock } from 'lucide-react';
import type { Question, Quiz, User as UserType } from '../App';

interface FlashCardProps {
  question: Question;
  quiz: Quiz;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswer: number;
  onAnswerSelect: (optionIndex: number) => void;
  showAnswer?: boolean;
}

export function FlashCard({ 
  question, 
  quiz, 
  questionNumber, 
  totalQuestions, 
  selectedAnswer, 
  onAnswerSelect,
  showAnswer = false 
}: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  };

  const { date, time } = formatDate(quiz.createdAt + 'T10:30:00'); // Adding time for demo

  return (
    <div className="perspective-1000 w-full max-w-2xl mx-auto">
      <div 
        className={`relative w-full h-96 transition-transform duration-700 preserve-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        style={{
          transformStyle: 'preserve-3d',
          perspective: '1000px'
        }}
      >
        {/* Front Side - Question */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <Card className="w-full h-full glass-card bg-gradient-primary border-2 border-white/30 shadow-2xl pulse-glow">
            <CardHeader className="text-center relative">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="secondary">
                  Question {questionNumber} of {totalQuestions}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleFlip}
                  className="text-muted-foreground hover:text-primary"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
              <CardTitle className="text-lg leading-relaxed text-white">
                {question.question}
              </CardTitle>
              <CardDescription className="text-white/80">
                Select your answer
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {question.options.map((option, index) => (
                <div
                  key={index}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 transform hover:scale-[1.02] backdrop-blur-sm ${
                    selectedAnswer === index
                      ? 'border-white bg-white/20 shadow-md text-white'
                      : 'border-white/30 hover:border-white/60 hover:shadow-sm bg-white/10 text-white'
                  } ${
                    showAnswer && index === question.correctAnswer
                      ? 'border-green-400 bg-green-400/20 text-white'
                      : ''
                  } ${
                    showAnswer && selectedAnswer === index && index !== question.correctAnswer
                      ? 'border-red-400 bg-red-400/20 text-white'
                      : ''
                  }`}
                  onClick={() => onAnswerSelect(index)}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedAnswer === index
                          ? 'border-primary bg-primary'
                          : 'border-muted-foreground'
                      }`}
                    >
                      {selectedAnswer === index && (
                        <div className="w-2.5 h-2.5 rounded-full bg-white" />
                      )}
                    </div>
                    <span className="flex-1">{option}</span>
                    {showAnswer && index === question.correctAnswer && (
                      <Badge variant="default" className="bg-green-600">✓</Badge>
                    )}
                    {showAnswer && selectedAnswer === index && index !== question.correctAnswer && (
                      <Badge variant="destructive">✗</Badge>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Back Side - Quiz Details */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden rotate-y-180"
          style={{ 
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)'
          }}
        >
          <Card className="w-full h-full glass-card bg-gradient-secondary border-2 border-white/30 shadow-2xl">
            <CardHeader className="text-center relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleFlip}
                className="absolute top-4 right-4 text-muted-foreground hover:text-primary"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
              <CardTitle className="text-xl mb-2 text-white">Quiz Information</CardTitle>
              <CardDescription className="text-white/80">Details about this quiz</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 flex flex-col justify-center h-full">
              <div className="text-center space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-medium text-white">{quiz.title}</h3>
                  <p className="text-white/80">{quiz.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                  <div className="backdrop-blur-sm bg-white/10 p-4 rounded-lg border border-white/20">
                    <div className="flex items-center justify-center space-x-2 text-white/70 mb-1">
                      <User className="h-4 w-4" />
                      <span className="text-sm">Created by</span>
                    </div>
                    <p className="font-medium text-white">Quiz Master</p>
                  </div>

                  <div className="backdrop-blur-sm bg-white/10 p-4 rounded-lg border border-white/20">
                    <div className="flex items-center justify-center space-x-2 text-white/70 mb-1">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">Date</span>
                    </div>
                    <p className="font-medium text-white">{date}</p>
                  </div>

                  <div className="backdrop-blur-sm bg-white/10 p-4 rounded-lg border border-white/20 sm:col-span-2">
                    <div className="flex items-center justify-center space-x-2 text-white/70 mb-1">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">Created at</span>
                    </div>
                    <p className="font-medium text-white">{time}</p>
                  </div>
                </div>

                <div className="flex justify-center space-x-4">
                  <Badge variant="outline">
                    {totalQuestions} Questions
                  </Badge>
                  <Badge variant="outline">
                    Question {questionNumber}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}