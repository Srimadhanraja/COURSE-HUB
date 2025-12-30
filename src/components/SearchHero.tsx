import { Search, Sparkles, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchHeroProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onOpenQuiz: () => void;
}

export function SearchHero({ searchValue, onSearchChange, onOpenQuiz }: SearchHeroProps) {
  return (
    <section className="gradient-hero py-16 md:py-24 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary-foreground rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-foreground rounded-full blur-3xl" />
      </div>
      
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground mb-4 animate-fade-in">
            Learn Without Limits
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            Discover thousands of courses from top platforms like Udemy, Coursera, and more.
          </p>

          {/* Quiz CTA */}
          <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.15s' }}>
            <Button
              onClick={onOpenQuiz}
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-xl hover:shadow-2xl transition-all w-full sm:w-auto text-sm sm:text-base active:scale-95"
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
              <span>Find My Perfect Learning Path</span>
            </Button>
            <p className="text-xs sm:text-sm text-primary-foreground/70 mt-2 px-2">
              Take a quick quiz to get personalized course recommendations
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for courses, topics, or instructors..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                className="h-14 pl-12 pr-4 text-base rounded-xl bg-card border-0 shadow-lg focus-visible:ring-2 focus-visible:ring-primary-foreground/30"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 text-xs sm:text-sm text-primary-foreground/80 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <span className="hidden sm:inline">Popular:</span>
            {['Python', 'React', 'Machine Learning', 'AWS'].map((topic) => (
              <button
                key={topic}
                onClick={() => onSearchChange(topic)}
                className="px-3 py-1.5 sm:py-1 rounded-full bg-primary-foreground/20 hover:bg-primary-foreground/30 active:bg-primary-foreground/40 transition-colors cursor-pointer touch-manipulation font-medium"
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
