import { useState } from 'react';
import { Filter, Info } from 'lucide-react';
import { Header } from '@/components/Header';
import { SearchHero } from '@/components/SearchHero';
import { FilterSidebar } from '@/components/FilterSidebar';
import { CourseGrid } from '@/components/CourseGrid';
import { SortDropdown } from '@/components/SortDropdown';
import { Button } from '@/components/ui/button';
import { QuizModal, QuizAnswers } from '@/components/QuizModal';
import { RecommendationSection } from '@/components/RecommendationSection';
import { useCourses } from '@/hooks/useCourses';
import { useRecommendations } from '@/hooks/useRecommendations';

const Index = () => {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers | null>(null);
  
  const {
    courses,
    filters,
    isLoading,
    updateFilter,
    resetFilters,
    activeFilterCount,
    totalResults,
  } = useCourses();

  const recommendations = useRecommendations(quizAnswers);
  const showRecommendations = quizAnswers !== null;

  const handleQuizComplete = (answers: QuizAnswers) => {
    setQuizAnswers(answers);
    // Close modal first
    setQuizOpen(false);
    // Scroll to top to see recommendations
    setTimeout(() => {
      const heroHeight = document.querySelector('header')?.offsetHeight || 0;
      window.scrollTo({ 
        top: heroHeight, 
        behavior: 'smooth' 
      });
    }, 100);
  };

  const handleClearRecommendations = () => {
    setQuizAnswers(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Disclaimer Banner */}
        <div className="bg-amber-50 dark:bg-amber-950/20 border-b border-amber-200 dark:border-amber-900">
          <div className="container py-3">
            <div className="flex items-center justify-center gap-2 text-sm text-amber-900 dark:text-amber-200">
              <Info className="w-4 h-4 flex-shrink-0" />
              <p className="text-center">
                <strong>Important:</strong> All prices, ratings, and course information are <strong>ESTIMATES ONLY</strong> and may be incorrect. Always verify on the official course website by clicking any course card.
              </p>
            </div>
          </div>
        </div>

        <SearchHero
          searchValue={filters.search}
          onSearchChange={(value) => updateFilter('search', value)}
          onOpenQuiz={() => setQuizOpen(true)}
        />

        {/* Recommendations Section */}
        {showRecommendations && (
          <RecommendationSection
            courses={recommendations}
            onClearRecommendations={handleClearRecommendations}
            careerGoal={quizAnswers.career}
          />
        )}

        <section className="container py-8 lg:py-12">
          {/* Results header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              {!showRecommendations && (
                <Button
                  variant="outline"
                  className="lg:hidden"
                  onClick={() => setMobileFiltersOpen(true)}
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="ml-2 px-2 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
                      {activeFilterCount}
                    </span>
                  )}
                </Button>
              )}
              <p className="text-muted-foreground">
                {showRecommendations ? (
                  <>
                    <span className="font-semibold text-primary">{recommendations.length}</span>{' '}
                    personalized recommendations
                  </>
                ) : (
                  <>
                    <span className="font-semibold text-foreground">{totalResults}</span>{' '}
                    {totalResults === 1 ? 'course' : 'courses'} found
                  </>
                )}
              </p>
            </div>
            
            {!showRecommendations && (
              <SortDropdown
                value={filters.sortBy}
                onChange={(value) => updateFilter('sortBy', value)}
              />
            )}
          </div>

          {!showRecommendations && (
            <div className="flex gap-8">
              <FilterSidebar
                filters={filters}
                onFilterChange={updateFilter}
                onReset={resetFilters}
                activeCount={activeFilterCount}
              />

              <div className="flex-1 min-w-0">
                <CourseGrid courses={courses} isLoading={isLoading} />
              </div>
            </div>
          )}

          {showRecommendations && (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-4">
                Want to explore more courses? Clear recommendations to see all available courses.
              </p>
            </div>
          )}
        </section>
      </main>

      {/* Quiz Modal */}
      <QuizModal
        open={quizOpen}
        onClose={() => setQuizOpen(false)}
        onComplete={handleQuizComplete}
      />

      {/* Mobile filters */}
      {mobileFiltersOpen && (
        <FilterSidebar
          filters={filters}
          onFilterChange={updateFilter}
          onReset={resetFilters}
          activeCount={activeFilterCount}
          isMobile
          onClose={() => setMobileFiltersOpen(false)}
        />
      )}

      <footer className="bg-card border-t border-border py-8">
        <div className="container text-center text-sm text-muted-foreground space-y-3">
          <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-900 max-w-3xl mx-auto">
            <p className="font-bold text-amber-900 dark:text-amber-200 text-base mb-2">
              ⚠️ CRITICAL DISCLAIMER
            </p>
            <p className="text-amber-900 dark:text-amber-200 mb-2">
              <strong>ALL PRICES, RATINGS, AND COURSE DETAILS ARE FOR DEMONSTRATION PURPOSES ONLY AND MAY BE INCORRECT.</strong>
            </p>
            <p className="text-amber-900 dark:text-amber-200 mb-2">
              Some courses listed as "free" may actually be paid, and vice versa. Prices shown do NOT reflect actual current pricing.
            </p>
            <p className="text-amber-900 dark:text-amber-200 font-semibold">
              ALWAYS click on a course card to visit the official website and verify ALL information before making any purchase decisions.
            </p>
          </div>
          <p className="mt-4">
            © 2024 CourseHub. This is a demo application for educational purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
