import { useMemo } from 'react';
import { Course, mockCourses } from '@/lib/mockCourses';
import { QuizAnswers } from '@/components/QuizModal';

const careerToCategoryMap: Record<string, string[]> = {
  'web-developer': ['Web Development'],
  'data-scientist': ['Data Science', 'Machine Learning'],
  'mobile-developer': ['Mobile Development'],
  'designer': ['Design'],
  'cloud-engineer': ['Cloud Computing'],
  'cyber-security': ['Cybersecurity'],
  'ai-engineer': ['Machine Learning'],
  'digital-marketer': ['Marketing'],
};

export function useRecommendations(answers: QuizAnswers | null) {
  const recommendations = useMemo(() => {
    if (!answers) return [];

    let filtered = [...mockCourses];
    let priorityFiltered = [...mockCourses];

    // Filter by career goal (category) - PRIMARY FILTER
    const relevantCategories = careerToCategoryMap[answers.career] || [];
    if (relevantCategories.length > 0) {
      filtered = filtered.filter(course =>
        relevantCategories.includes(course.category)
      );
      priorityFiltered = [...filtered];
    }

    // If no courses match career, keep all courses but mark them lower priority
    if (filtered.length === 0) {
      filtered = [...mockCourses];
    }

    // Filter by skill level
    if (answers.skillLevel !== 'All Levels') {
      const skillFiltered = filtered.filter(course =>
        course.difficulty === answers.skillLevel || course.difficulty === 'All Levels'
      );
      // Only apply if we still have courses
      if (skillFiltered.length > 0) {
        filtered = skillFiltered;
      }
    }

    // Filter by time availability (duration) - More flexible
    if (answers.timeAvailability === 'short') {
      // Prefer shorter courses (< 25 hours)
      const timeFiltered = filtered.filter(course => {
        const hours = parseInt(course.duration);
        return !isNaN(hours) && hours < 25;
      });
      if (timeFiltered.length > 0) {
        filtered = timeFiltered;
      }
    } else if (answers.timeAvailability === 'medium') {
      // Medium courses (20-50 hours or includes months)
      const timeFiltered = filtered.filter(course => {
        const hours = parseInt(course.duration);
        const hasMonths = course.duration.includes('month');
        return (!isNaN(hours) && hours >= 15 && hours <= 50) || hasMonths;
      });
      if (timeFiltered.length > 0) {
        filtered = timeFiltered;
      }
    }
    // 'long' - no filter, all durations are fine

    // Filter by budget - More flexible
    let budgetFiltered = filtered;
    if (answers.budget === 'free') {
      budgetFiltered = filtered.filter(course => course.price === 0);
    } else if (answers.budget === 'low') {
      budgetFiltered = filtered.filter(course => course.price === 0 || course.price <= 1500);
    } else if (answers.budget === 'medium') {
      budgetFiltered = filtered.filter(course => 
        course.price === 0 || (course.price > 0 && course.price <= 4000)
      );
    } else if (answers.budget === 'high') {
      budgetFiltered = filtered; // All courses
    }

    // Only apply budget filter if we have results
    if (budgetFiltered.length > 0) {
      filtered = budgetFiltered;
    }

    // If still no results, fall back to just career-based filtering
    if (filtered.length === 0) {
      filtered = priorityFiltered;
    }

    // If still no results, show top-rated courses from all categories
    if (filtered.length === 0) {
      filtered = [...mockCourses];
    }

    // Sort by rating and bestseller status
    filtered.sort((a, b) => {
      if (a.isBestseller && !b.isBestseller) return -1;
      if (!a.isBestseller && b.isBestseller) return 1;
      return b.rating - a.rating;
    });

    // Limit to top 12 recommendations
    return filtered.slice(0, 12);
  }, [answers]);

  return recommendations;
}
