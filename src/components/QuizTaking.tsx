import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { FlashCard } from './FlashCard';
import type { Quiz, User, QuizAttempt } from '../App';

interface QuizTakingProps {
  quiz: Quiz;
  currentUser: User;
  onComplete: (attempt: Omit<QuizAttempt, 'id'>) => void;
  onBack: () => void;
}

export function QuizTaking({ quiz, currentUser, onComplete, onBack }: QuizTakingProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(quiz.questions.length).fill(-1));
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1;
  const canProceed = answers[currentQuestionIndex] !== -1;

  const handleAnswerSelect = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      // Calculate score
      const score = answers.reduce((total, answer, index) => {
        return total + (answer === quiz.questions[index].correctAnswer ? 1 : 0);
      }, 0);

      const attempt: Omit<QuizAttempt, 'id'> = {
        userId: currentUser.id,
        quizId: quiz.id,
        answers,
        score,
        completedAt: new Date().toISOString()
      };

      setIsCompleted(true);
      onComplete(attempt);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  if (isCompleted) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-6">
        <div className="space-y-4">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
          <h1>Quiz Completed!</h1>
          <p className="text-muted-foreground">
            Your responses have been submitted. View your results to see how you did.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="outline" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Quizzes
        </Button>
        <div className="flex-1">
          <h1 className="text-xl">{quiz.title}</h1>
          <p className="text-muted-foreground">
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="w-full" />
      </div>

      {/* FlashCard */}
      <FlashCard
        question={currentQuestion}
        quiz={quiz}
        questionNumber={currentQuestionIndex + 1}
        totalQuestions={quiz.questions.length}
        selectedAnswer={answers[currentQuestionIndex]}
        onAnswerSelect={handleAnswerSelect}
      />

      {/* Navigation */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>
        
        <Button
          onClick={handleNext}
          disabled={!canProceed}
        >
          {isLastQuestion ? 'Submit Quiz' : 'Next'}
          {!isLastQuestion && <ArrowRight className="h-4 w-4 ml-2" />}
        </Button>
      </div>

      {/* Answer Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Quiz Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {quiz.questions.map((_, index) => (
              <div
                key={index}
                className={`w-8 h-8 rounded flex items-center justify-center text-xs cursor-pointer ${
                  index === currentQuestionIndex
                    ? 'bg-primary text-primary-foreground'
                    : answers[index] !== -1
                    ? 'bg-green-100 text-green-700 border border-green-200'
                    : 'bg-muted text-muted-foreground border'
                }`}
                onClick={() => setCurrentQuestionIndex(index)}
              >
                {index + 1}
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Click on a number to jump to that question
          </p>
        </CardContent>
      </Card>
    </div>
  );
}