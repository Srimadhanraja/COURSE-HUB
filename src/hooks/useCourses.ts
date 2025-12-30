import { useState, useEffect, useMemo } from 'react';
import { mockCourses, Course } from '@/lib/mockCourses';

export interface FilterState {
  search: string;
  category: string;
  difficulty: string;
  platform: string;
  priceRange: { min: number; max: number };
  minRating: number;
  sortBy: 'relevance' | 'rating' | 'price-low' | 'price-high' | 'popular';
}

const initialFilters: FilterState = {
  search: '',
  category: 'All Categories',
  difficulty: 'All Levels',
  platform: 'All Platforms',
  priceRange: { min: 0, max: Infinity },
  minRating: 0,
  sortBy: 'relevance',
};

// Simulate API call with delay
const fetchCourses = (filters: FilterState): Promise<Course[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...mockCourses];

      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(
          (course) =>
            course.title.toLowerCase().includes(searchLower) ||
            course.instructor.toLowerCase().includes(searchLower) ||
            course.category.toLowerCase().includes(searchLower) ||
            course.description.toLowerCase().includes(searchLower)
        );
      }

      // Category filter
      if (filters.category !== 'All Categories') {
        filtered = filtered.filter((course) => course.category === filters.category);
      }

      // Difficulty filter
      if (filters.difficulty !== 'All Levels') {
        filtered = filtered.filter(
          (course) => course.difficulty === filters.difficulty || course.difficulty === 'All Levels'
        );
      }

      // Platform filter
      if (filters.platform !== 'All Platforms') {
        filtered = filtered.filter((course) => course.platform === filters.platform);
      }

      // Price range filter
      if (filters.priceRange.max !== Infinity || filters.priceRange.min !== 0) {
        filtered = filtered.filter(
          (course) =>
            course.price >= filters.priceRange.min && course.price <= filters.priceRange.max
        );
      }

      // Rating filter
      if (filters.minRating > 0) {
        filtered = filtered.filter((course) => course.rating >= filters.minRating);
      }

      // Sorting
      switch (filters.sortBy) {
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating);
          break;
        case 'price-low':
          filtered.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          filtered.sort((a, b) => b.price - a.price);
          break;
        case 'popular':
          filtered.sort((a, b) => b.enrolledCount - a.enrolledCount);
          break;
        default:
          // relevance - bestsellers first, then by rating
          filtered.sort((a, b) => {
            if (a.isBestseller && !b.isBestseller) return -1;
            if (!a.isBestseller && b.isBestseller) return 1;
            return b.rating - a.rating;
          });
      }

      resolve(filtered);
    }, 600); // Simulate network delay
  });
};

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    fetchCourses(filters)
      .then((data) => {
        setCourses(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError('Failed to fetch courses. Please try again.');
        setIsLoading(false);
      });
  }, [filters]);

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters(initialFilters);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'All Categories') count++;
    if (filters.difficulty !== 'All Levels') count++;
    if (filters.platform !== 'All Platforms') count++;
    if (filters.priceRange.max !== Infinity || filters.priceRange.min !== 0) count++;
    if (filters.minRating > 0) count++;
    return count;
  }, [filters]);

  return {
    courses,
    filters,
    isLoading,
    error,
    updateFilter,
    resetFilters,
    activeFilterCount,
    totalResults: courses.length,
  };
}
