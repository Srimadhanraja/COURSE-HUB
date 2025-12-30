import { Sparkles, TrendingUp } from 'lucide-react';
import { CourseCard } from './CourseCard';
import { Course } from '@/lib/mockCourses';
import { Button } from './ui/button';

interface RecommendationSectionProps {
  courses: Course[];
  onClearRecommendations: () => void;
  careerGoal: string;
}

const careerLabels: Record<string, string> = {
  'web-developer': 'Web Developer',
  'data-scientist': 'Data Scientist',
  'mobile-developer': 'Mobile App Developer',
  'designer': 'UI/UX Designer',
  'cloud-engineer': 'Cloud Engineer',
  'cyber-security': 'Cybersecurity Expert',
  'ai-engineer': 'AI/ML Engineer',
  'digital-marketer': 'Digital Marketer',
};

export function RecommendationSection({
  courses,
  onClearRecommendations,
  careerGoal,
}: RecommendationSectionProps) {
  return (
    <section className="container py-6 sm:py-8 lg:py-12 border-t-4 border-primary/20 bg-gradient-to-b from-primary/5 to-background">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6 sm:mb-8">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground">
              Recommended for You
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground">
            Personalized courses to help you become a{' '}
            <span className="font-semibold text-foreground">
              {careerLabels[careerGoal] || 'professional'}
            </span>
          </p>
        </div>
        <Button 
          variant="outline" 
          onClick={onClearRecommendations}
          className="w-full sm:w-auto whitespace-nowrap"
        >
          Show All Courses
        </Button>
      </div>

      <div className="mb-6 flex items-center gap-2 text-xs sm:text-sm">
        <TrendingUp className="w-4 h-4 text-primary" />
        <span className="text-muted-foreground">
          {courses.length > 0 
            ? 'Based on your skill level, time availability, and budget'
            : 'No exact matches found, but here are some great alternatives'}
        </span>
      </div>

      {courses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {courses.map((course, index) => (
            <CourseCard key={course.id} course={course} index={index} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-card rounded-xl border-2 border-dashed border-border">
          <div className="max-w-md mx-auto px-4">
            <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">
              No courses match all your criteria
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your preferences or browse all courses to find what you're looking for.
            </p>
            <Button onClick={onClearRecommendations} variant="default">
              Browse All Courses
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
