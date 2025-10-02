import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Trophy, CheckCircle, XCircle, RotateCcw, ArrowLeft } from 'lucide-react';
import type { Quiz, QuizAttempt } from '../App';

interface QuizResultsProps {
  attempt: QuizAttempt;
  quiz: Quiz;
  onBackToQuizzes: () => void;
  onRetakeQuiz: () => void;
}

export function QuizResults({ attempt, quiz, onBackToQuizzes, onRetakeQuiz }: QuizResultsProps) {
  const percentage = (attempt.score / quiz.questions.length) * 100;
  const passed = percentage >= 70; // Consider 70% as passing

  const getScoreColor = () => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 70) return 'text-blue-600';
    if (percentage >= 50) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = () => {
    if (percentage >= 90) return 'Excellent work! 🎉';
    if (percentage >= 70) return 'Great job! 👏';
    if (percentage >= 50) return 'Good effort! 👍';
    return 'Keep trying! 💪';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Results Header */}
      <Card>
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            <Trophy className={`h-8 w-8 ${getScoreColor()}`} />
          </div>
          <CardTitle>Quiz Completed!</CardTitle>
          <CardDescription>{quiz.title}</CardDescription>
        </CardHeader>
        <CardContent className="text-center space-y-6">
          <div className="space-y-2">
            <div className={`text-4xl ${getScoreColor()}`}>
              {attempt.score}/{quiz.questions.length}
            </div>
            <div className="text-muted-foreground">
              {Math.round(percentage)}% Correct
            </div>
            <div className={getScoreColor()}>
              {getScoreMessage()}
            </div>
          </div>

          <div className="max-w-md mx-auto space-y-2">
            <div className="flex justify-between text-sm">
              <span>Score</span>
              <span>{Math.round(percentage)}%</span>
            </div>
            <Progress value={percentage} className="h-3" />
          </div>

          <div className="flex items-center justify-center space-x-4">
            <Badge variant={passed ? 'default' : 'destructive'}>
              {passed ? 'Passed' : 'Failed'}
            </Badge>
            <Badge variant="outline">
              {new Date(attempt.completedAt).toLocaleDateString()}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Question Review */}
      <Card>
        <CardHeader>
          <CardTitle>Question Review</CardTitle>
          <CardDescription>
            See how you performed on each question
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {quiz.questions.map((question, index) => {
            const userAnswer = attempt.answers[index];
            const isCorrect = userAnswer === question.correctAnswer;
            
            return (
              <div key={question.id} className="space-y-3 pb-6 border-b last:border-b-0">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {isCorrect ? (
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">
                      Question {index + 1}: {question.question}
                    </h4>
                  </div>
                </div>

                <div className="ml-8 space-y-2">
                  {question.options.map((option, optionIndex) => {
                    const isUserAnswer = userAnswer === optionIndex;
                    const isCorrectAnswer = question.correctAnswer === optionIndex;
                    
                    let className = 'p-3 rounded border ';
                    
                    if (isCorrectAnswer) {
                      className += 'border-green-200 bg-green-50 text-green-800';
                    } else if (isUserAnswer && !isCorrectAnswer) {
                      className += 'border-red-200 bg-red-50 text-red-800';
                    } else {
                      className += 'border-muted bg-muted/50 text-muted-foreground';
                    }

                    return (
                      <div key={optionIndex} className={className}>
                        <div className="flex items-center space-x-2">
                          <span>{option}</span>
                          {isCorrectAnswer && (
                            <Badge variant="secondary" className="text-xs">Correct</Badge>
                          )}
                          {isUserAnswer && !isCorrectAnswer && (
                            <Badge variant="destructive" className="text-xs">Your Answer</Badge>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="outline" onClick={onBackToQuizzes}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Quizzes
        </Button>
        <Button onClick={onRetakeQuiz}>
          <RotateCcw className="h-4 w-4 mr-2" />
          Retake Quiz
        </Button>
      </div>
    </div>
  );
}