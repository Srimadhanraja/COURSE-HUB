import { X, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { categories, difficulties, platforms, priceRanges, ratingOptions } from '@/lib/mockCourses';
import { FilterState } from '@/hooks/useCourses';
import { Star } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: <K extends keyof FilterState>(key: K, value: FilterState[K]) => void;
  onReset: () => void;
  activeCount: number;
  isMobile?: boolean;
  onClose?: () => void;
}

export function FilterSidebar({
  filters,
  onFilterChange,
  onReset,
  activeCount,
  isMobile,
  onClose,
}: FilterSidebarProps) {
  const content = (
    <>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-foreground">Filters</h2>
          {activeCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
              {activeCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <Button variant="ghost" size="sm" onClick={onReset} className="text-muted-foreground">
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          )}
          {isMobile && onClose && (
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        {/* Category */}
        <div>
          <Label className="text-sm font-semibold text-foreground mb-3 block">Category</Label>
          <RadioGroup
            value={filters.category}
            onValueChange={(value) => onFilterChange('category', value)}
            className="space-y-2"
          >
            {categories.map((cat) => (
              <div key={cat} className="flex items-center space-x-2">
                <RadioGroupItem value={cat} id={`cat-${cat}`} />
                <Label htmlFor={`cat-${cat}`} className="text-sm text-foreground cursor-pointer">
                  {cat}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <Separator />

        {/* Difficulty */}
        <div>
          <Label className="text-sm font-semibold text-foreground mb-3 block">Difficulty</Label>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((diff) => (
              <Button
                key={diff}
                variant={filters.difficulty === diff ? 'filterActive' : 'filter'}
                size="sm"
                onClick={() => onFilterChange('difficulty', diff)}
              >
                {diff}
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        {/* Platform */}
        <div>
          <Label className="text-sm font-semibold text-foreground mb-3 block">Platform</Label>
          <RadioGroup
            value={filters.platform}
            onValueChange={(value) => onFilterChange('platform', value)}
            className="space-y-2"
          >
            {platforms.map((plat) => (
              <div key={plat} className="flex items-center space-x-2">
                <RadioGroupItem value={plat} id={`plat-${plat}`} />
                <Label htmlFor={`plat-${plat}`} className="text-sm text-foreground cursor-pointer">
                  {plat}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <Separator />

        {/* Price */}
        <div>
          <Label className="text-sm font-semibold text-foreground mb-3 block">Price</Label>
          <div className="flex flex-wrap gap-2">
            {priceRanges.map((range) => (
              <Button
                key={range.label}
                variant={
                  filters.priceRange.min === range.min && filters.priceRange.max === range.max
                    ? 'filterActive'
                    : 'filter'
                }
                size="sm"
                onClick={() => onFilterChange('priceRange', { min: range.min, max: range.max })}
              >
                {range.label}
              </Button>
            ))}
          </div>
        </div>

        <Separator />

        {/* Rating */}
        <div>
          <Label className="text-sm font-semibold text-foreground mb-3 block">Rating</Label>
          <RadioGroup
            value={filters.minRating.toString()}
            onValueChange={(value) => onFilterChange('minRating', parseFloat(value))}
            className="space-y-2"
          >
            {ratingOptions.map((opt) => (
              <div key={opt.label} className="flex items-center space-x-2">
                <RadioGroupItem value={opt.value.toString()} id={`rating-${opt.value}`} />
                <Label
                  htmlFor={`rating-${opt.value}`}
                  className="text-sm text-foreground cursor-pointer flex items-center gap-1"
                >
                  {opt.value > 0 && <Star className="w-4 h-4 fill-rating text-rating" />}
                  {opt.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <div className="fixed inset-0 z-50 bg-background">
        <ScrollArea className="h-full p-6">{content}</ScrollArea>
      </div>
    );
  }

  return (
    <aside className="w-72 shrink-0 hidden lg:block">
      <div className="sticky top-6 bg-card rounded-xl p-6 shadow-card">{content}</div>
    </aside>
  );
}
