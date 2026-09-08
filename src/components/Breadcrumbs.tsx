import React from 'react';
import { useData } from '../context/DataContext';
import { ActiveView } from '../types';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  view?: ActiveView;
  onClick?: () => void;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = 'mb-4' }) => {
  const { setActiveView } = useData();

  return (
    <nav aria-label="Breadcrumb" className={`flex items-center flex-wrap gap-1.5 text-xs text-slate-400 ${className}`}>
      <button
        onClick={() => {
          setActiveView('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="inline-flex items-center gap-1 text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
        aria-label="Return to MDRC Homepage"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </button>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;

        return (
          <React.Fragment key={`${item.label}-${index}`}>
            <ChevronRight className="w-3 h-3 text-slate-600 flex-shrink-0" aria-hidden="true" />
            {isLast || (!item.view && !item.onClick) ? (
              <span className="text-slate-200 font-medium truncate max-w-[200px] sm:max-w-[320px]" aria-current="page">
                {item.label}
              </span>
            ) : (
              <button
                onClick={() => {
                  if (item.onClick) {
                    item.onClick();
                  } else if (item.view) {
                    setActiveView(item.view);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="text-slate-400 hover:text-blue-400 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
