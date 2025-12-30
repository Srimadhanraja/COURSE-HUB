export function CourseCardSkeleton() {
  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-card animate-pulse">
      {/* Thumbnail skeleton */}
      <div className="aspect-video bg-muted" />
      
      {/* Content skeleton */}
      <div className="p-4 space-y-3">
        <div className="h-5 bg-muted rounded w-full" />
        <div className="h-5 bg-muted rounded w-3/4" />
        <div className="h-4 bg-muted rounded w-1/2" />
        
        <div className="flex items-center gap-2">
          <div className="h-4 bg-muted rounded w-8" />
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-4 h-4 bg-muted rounded" />
            ))}
          </div>
          <div className="h-4 bg-muted rounded w-16" />
        </div>
        
        <div className="flex items-center gap-4">
          <div className="h-4 bg-muted rounded w-16" />
          <div className="h-4 bg-muted rounded w-12" />
          <div className="h-5 bg-muted rounded w-20" />
        </div>
        
        <div className="pt-3 border-t border-border">
          <div className="h-6 bg-muted rounded w-20" />
        </div>
      </div>
    </div>
  );
}
