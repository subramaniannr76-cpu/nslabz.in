import React from 'react';
import {
  Blocks,
  BookOpen,
  Cpu,
  LayoutGrid,
  Ruler,
  Scissors,
  SlidersHorizontal,
  Wrench,
} from 'lucide-react';
import type { CategoryIconKey } from '../types';

interface CategoryIconProps {
  icon: CategoryIconKey;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ icon, className = 'h-5 w-5' }) => {
  switch (icon) {
    case 'saw':
      return <Scissors className={className} aria-hidden="true" />;
    case 'ruler':
      return <Ruler className={className} aria-hidden="true" />;
    case 'blocks':
      return <Blocks className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={className} aria-hidden="true" />;
    case 'grid':
    default:
      return <LayoutGrid className={className} aria-hidden="true" />;
  }
};
