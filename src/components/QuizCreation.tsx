import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Plus, Trash2, Save, Eye } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { FlashCard } from './FlashCard';
import type { Quiz, Question, User } from '../App';

interface QuizCreationProps {
  onCreateQuiz: (quiz: Omit<Quiz, 'id' | 'createdAt'>) => void;
  currentUser: User;
}

export function QuizCreation({ onCreateQuiz, currentUser }: QuizCreationProps) {
  const [quizTitle, setQuizTitle] = useState('');
  const [quizDescription, setQuizDescription] = useState('');
  const [questions, setQuestions] = useState<Omit<Question, 'id'>[]>([
    {
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    }
  ]);

  const addQuestion = () => {
    setQuestions(prev => [...prev, {
      question: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    }]);
  };

  const removeQuestion = (index: number) => {
    if (questions.length > 1) {
      setQuestions(prev => prev.filter((_, i) => i !== index));
    }
  };

  const updateQuestion = (index: number, field: string, value: any) => {
    setQuestions(prev => prev.map((q, i) => 
      i === index ? { ...q, [field]: value } : q
    ));
  };

  const updateOption = (questionIndex: number, optionIndex: number, value: string) => {
    setQuestions(prev => prev.map((q, i) => 
      i === questionIndex 
        ? { ...q, options: q.options.map((opt, j) => j === optionIndex ? value : opt) }
        : q
    ));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!quizTitle.trim()) {
      toast.error('Please enter a quiz title');
      return;
    }

    if (!quizDescription.trim()) {
      toast.error('Please enter a quiz description');
      return;
    }

    // Validate questions
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      
      if (!q.question.trim()) {
        toast.error(`Please enter a question for question ${i + 1}`);
        return;
      }

      const filledOptions = q.options.filter(opt => opt.trim() !== '');
      if (filledOptions.length < 2) {
        toast.error(`Question ${i + 1} must have at least 2 options`);
        return;
      }

      if (!q.options[q.correctAnswer].trim()) {
        toast.error(`The correct answer for question ${i + 1} cannot be empty`);
        return;
      }
    }

    const quiz: Omit<Quiz, 'id' | 'createdAt'> = {
      title: quizTitle.trim(),
      description: quizDescription.trim(),
      createdBy: currentUser.id,
      questions: questions.map((q, index) => ({
        id: `q_${index}`,
        question: q.question.trim(),
        options: q.options.filter(opt => opt.trim() !== ''),
        correctAnswer: q.correctAnswer
      }))
    };

    onCreateQuiz(quiz);
    toast.success('Quiz created successfully!');
  };

  // Create a preview quiz object for the flashcard preview
  const previewQuiz: Quiz = {
    id: 'preview',
    title: quizTitle || 'Quiz Title',
    description: quizDescription || 'Quiz Description',
    createdBy: currentUser.id,
    createdAt: new Date().toISOString().split('T')[0],
    questions: questions.map((q, index) => ({
      id: `preview_${index}`,
      question: q.question || 'Sample question text',
      options: q.options.map(opt => opt || 'Sample option'),
      correctAnswer: q.correctAnswer
    }))
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Create New Quiz</CardTitle>
          <CardDescription>
            Build a custom quiz with multiple-choice questions that will appear as interactive flashcards
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Quiz Details */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Quiz Title</Label>
                <Input
                  id="title"
                  placeholder="Enter quiz title"
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what this quiz is about"
                  value={quizDescription}
                  onChange={(e) => setQuizDescription(e.target.value)}
                  rows={3}
                />
              </div>
            </div>

            {/* Questions with Tabs for Edit/Preview */}
            <Tabs defaultValue="edit" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3>Questions</h3>
                <div className="flex items-center space-x-2">
                  <TabsList>
                    <TabsTrigger value="edit" className="flex items-center space-x-1">
                      <span>Edit</span>
                    </TabsTrigger>
                    <TabsTrigger value="preview" className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>Preview</span>
                    </TabsTrigger>
                  </TabsList>
                  <Button type="button" onClick={addQuestion} variant="outline" size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Question
                  </Button>
                </div>
              </div>

              <TabsContent value="edit" className="space-y-4">

                {questions.map((question, questionIndex) => (
                  <Card key={questionIndex}>
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">Question {questionIndex + 1}</CardTitle>
                        {questions.length > 1 && (
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            onClick={() => removeQuestion(questionIndex)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label>Question Text</Label>
                        <Textarea
                          placeholder="Enter your question"
                          value={question.question}
                          onChange={(e) => updateQuestion(questionIndex, 'question', e.target.value)}
                          rows={2}
                        />
                      </div>

                      <div className="space-y-3">
                        <Label>Answer Options</Label>
                        {question.options.map((option, optionIndex) => (
                          <div key={optionIndex} className="flex items-center space-x-3">
                            <input
                              type="radio"
                              name={`correct-${questionIndex}`}
                              checked={question.correctAnswer === optionIndex}
                              onChange={() => updateQuestion(questionIndex, 'correctAnswer', optionIndex)}
                              className="mt-1"
                            />
                            <div className="flex-1">
                              <Input
                                placeholder={`Option ${optionIndex + 1}`}
                                value={option}
                                onChange={(e) => updateOption(questionIndex, optionIndex, e.target.value)}
                              />
                            </div>
                          </div>
                        ))}
                        <p className="text-sm text-muted-foreground">
                          Select the radio button next to the correct answer
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="preview" className="space-y-6">
                {questions.length > 0 && (
                  <div className="space-y-4">
                    <p className="text-muted-foreground text-center">
                      Preview how your questions will appear as flashcards. Click the rotate button to see quiz details on the back.
                    </p>
                    {questions.map((question, index) => {
                      const hasContent = question.question.trim() || question.options.some(opt => opt.trim());
                      if (!hasContent) return null;
                      
                      return (
                        <FlashCard
                          key={index}
                          question={{
                            id: `preview_${index}`,
                            question: question.question || `Question ${index + 1}`,
                            options: question.options.map(opt => opt || 'Option'),
                            correctAnswer: question.correctAnswer
                          }}
                          quiz={previewQuiz}
                          questionNumber={index + 1}
                          totalQuestions={questions.length}
                          selectedAnswer={-1}
                          onAnswerSelect={() => {}} // Preview mode - no interaction
                        />
                      );
                    })}
                  </div>
                )}
                {questions.every(q => !q.question.trim() && !q.options.some(opt => opt.trim())) && (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>Add questions to see the flashcard preview</p>
                  </div>
                )}
              </TabsContent>
            </Tabs>

            <div className="flex justify-end space-x-4">
              <Button type="submit" className="flex items-center space-x-2">
                <Save className="h-4 w-4" />
                <span>Create Quiz</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}