import { Star, Users, Clock, ExternalLink, Info } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Course } from '@/lib/mockCourses';

interface CourseCardProps {
  course: Course;
  index: number;
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(0) + 'K';
  }
  return num.toString();
}

export function CourseCard({ course, index }: CourseCardProps) {
  const handleClick = () => {
    window.open(course.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <article
      onClick={handleClick}
      className="group bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 animate-fade-in cursor-pointer"
      style={{ animationDelay: `${index * 0.05}s` }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* External Link Icon */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-primary text-primary-foreground rounded-full p-3 shadow-lg">
            <ExternalLink className="w-6 h-6" />
          </div>
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {course.isBestseller && <Badge variant="bestseller">Bestseller</Badge>}
          {course.isNew && <Badge variant="new">New</Badge>}
        </div>
        
        <Badge variant="platform" className="absolute top-3 right-3">
          {course.platform}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-bold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {course.title}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-2">{course.instructor}</p>
        
        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-1">
            <span className="font-bold text-foreground">{course.rating}</span>
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(course.rating)
                      ? 'fill-rating text-rating'
                      : 'fill-muted text-muted'
                  }`}
                />
              ))}
            </div>
          </div>
          <span className="text-xs text-muted-foreground">
            ({formatNumber(course.reviewCount)})
          </span>
        </div>

        {/* Meta info */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {course.duration}
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            {formatNumber(course.enrolledCount)}
          </div>
          <Badge variant="difficulty" className="text-xs">
            {course.difficulty}
          </Badge>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 pt-3 border-t border-border">
          {course.price === 0 ? (
            <span className="text-lg font-bold text-success">Free</span>
          ) : (
            <>
              <span className="text-lg font-bold text-foreground">₹{course.price.toFixed(0)}</span>
              {course.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ₹{course.originalPrice.toFixed(0)}
                </span>
              )}
            </>
          )}
        </div>
        
        {/* Verification Notice */}
        <div className="flex items-start gap-1.5 mt-2 text-xs text-amber-600 dark:text-amber-400 font-medium">
          <Info className="w-3 h-3 mt-0.5 flex-shrink-0" />
          <span>Price may be incorrect - verify on official site</span>
        </div>
      </div>
    </article>
  );
}
