import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Sparkles, ArrowRight, ArrowLeft } from 'lucide-react';

export interface QuizAnswers {
  career: string;
  skillLevel: string;
  timeAvailability: string;
  budget: string;
}

interface QuizModalProps {
  open: boolean;
  onClose: () => void;
  onComplete: (answers: QuizAnswers) => void;
}

const questions = [
  {
    id: 'career',
    question: 'What do you want to become?',
    options: [
      { value: 'web-developer', label: 'Web Developer', icon: '💻' },
      { value: 'data-scientist', label: 'Data Scientist', icon: '📊' },
      { value: 'mobile-developer', label: 'Mobile App Developer', icon: '📱' },
      { value: 'designer', label: 'UI/UX Designer', icon: '🎨' },
      { value: 'cloud-engineer', label: 'Cloud Engineer', icon: '☁️' },
      { value: 'cyber-security', label: 'Cybersecurity Expert', icon: '🔒' },
      { value: 'ai-engineer', label: 'AI/ML Engineer', icon: '🤖' },
      { value: 'digital-marketer', label: 'Digital Marketer', icon: '📈' },
    ],
  },
  {
    id: 'skillLevel',
    question: 'What is your current skill level?',
    options: [
      { value: 'Beginner', label: 'Beginner', description: 'Just starting out' },
      { value: 'Intermediate', label: 'Intermediate', description: 'Some experience' },
      { value: 'Advanced', label: 'Advanced', description: 'Expert level' },
    ],
  },
  {
    id: 'timeAvailability',
    question: 'How much time can you dedicate per week?',
    options: [
      { value: 'short', label: 'Less than 5 hours', description: 'Quick learning sessions' },
      { value: 'medium', label: '5-15 hours', description: 'Regular practice' },
      { value: 'long', label: 'More than 15 hours', description: 'Intensive learning' },
    ],
  },
  {
    id: 'budget',
    question: 'What is your budget for learning?',
    options: [
      { value: 'free', label: 'Free', description: 'No cost courses only' },
      { value: 'low', label: 'Under ₹1500', description: 'Budget-friendly' },
      { value: 'medium', label: '₹1500 - ₹4000', description: 'Moderate investment' },
      { value: 'high', label: 'Over ₹4000', description: 'Premium courses' },
    ],
  },
];

export function QuizModal({ open, onClose, onComplete }: QuizModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});

  const currentQuestion = questions[currentStep];
  const isLastStep = currentStep === questions.length - 1;
  const currentAnswer = answers[currentQuestion.id as keyof QuizAnswers];

  const handleNext = () => {
    if (isLastStep && currentAnswer) {
      onComplete(answers as QuizAnswers);
      handleClose();
    } else if (currentAnswer) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleClose = () => {
    setCurrentStep(0);
    setAnswers({});
    onClose();
  };

  const handleAnswerChange = (value: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: value });
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl sm:text-2xl">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            Find Your Perfect Learning Path
          </DialogTitle>
        </DialogHeader>

        <div className="py-4 sm:py-6">
          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Question {currentStep + 1} of {questions.length}</span>
              <span>{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-primary/80 transition-all duration-300"
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4 sm:mb-6">
            {currentQuestion.question}
          </h3>

          {/* Options */}
          <RadioGroup value={currentAnswer} onValueChange={handleAnswerChange}>
            <div className="grid gap-2 sm:gap-3">
              {currentQuestion.options.map((option) => (
                <div key={option.value} className="relative">
                  <RadioGroupItem
                    value={option.value}
                    id={option.value}
                    className="peer sr-only"
                  />
                  <Label
                    htmlFor={option.value}
                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-lg border-2 border-border bg-card cursor-pointer transition-all hover:border-primary/50 hover:bg-primary/5 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 peer-data-[state=checked]:shadow-md active:scale-[0.98]"
                  >
                    {'icon' in option && (
                      <span className="text-2xl sm:text-3xl flex-shrink-0">{option.icon}</span>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-foreground text-sm sm:text-base">{option.label}</div>
                      {'description' in option && (
                        <div className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                          {option.description}
                        </div>
                      )}
                    </div>
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </div>

        {/* Navigation */}
        <div className="flex justify-between gap-2 sm:gap-3 pt-4 border-t">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="min-w-[80px] sm:min-w-[100px]"
          >
            <ArrowLeft className="w-4 h-4 mr-1 sm:mr-2" />
            <span className="hidden xs:inline">Back</span>
          </Button>
          <Button
            onClick={handleNext}
            disabled={!currentAnswer}
            className="min-w-[120px] sm:min-w-[160px] flex-1 sm:flex-initial"
          >
            {isLastStep ? (
              <span className="text-sm sm:text-base">Get Recommendations</span>
            ) : (
              <>
                <span className="text-sm sm:text-base">Next</span>
                <ArrowRight className="w-4 h-4 ml-1 sm:ml-2" />
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
