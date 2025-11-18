import React from 'react';
import { Check, Circle } from 'lucide-react';
import { cn } from '../ui/utils';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export interface TimelineItem {
  id: string;
  timestamp: string;
  title: string;
  description?: string;
  status: 'completed' | 'current' | 'pending';
  image?: string;
  metadata?: Array<{ label: string; value: string }>;
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
}

export function Timeline({ items, className }: TimelineProps) {
  return (
    <div className={cn('space-y-6', className)}>
      {items.map((item, index) => (
        <div key={item.id} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center border-2 shrink-0',
                item.status === 'completed' && 'bg-success border-success text-success-foreground',
                item.status === 'current' && 'bg-brand-primary border-brand-primary text-brand-primary-foreground',
                item.status === 'pending' && 'border-border text-muted-foreground'
              )}
            >
              {item.status === 'completed' ? (
                <Check className="w-4 h-4" />
              ) : (
                <Circle className="w-3 h-3 fill-current" />
              )}
            </div>
            {index < items.length - 1 && (
              <div className={cn(
                'w-0.5 flex-1 mt-2 min-h-8',
                item.status === 'completed' ? 'bg-success' : 'bg-border'
              )} />
            )}
          </div>
          <div className="flex-1 pb-8">
            <div className="flex items-baseline justify-between mb-1">
              <h4 className={cn(
                item.status === 'pending' && 'text-muted-foreground'
              )}>
                {item.title}
              </h4>
              <span className="text-muted-foreground ml-4">
                {item.timestamp}
              </span>
            </div>
            {item.description && (
              <p className="text-muted-foreground mb-2">{item.description}</p>
            )}
            {item.image && (
              <ImageWithFallback
                src={item.image}
                alt={item.title}
                className="w-full max-w-sm h-48 object-cover rounded-lg mt-2"
              />
            )}
            {item.metadata && item.metadata.length > 0 && (
              <div className="mt-2 space-y-1">
                {item.metadata.map((meta, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-muted-foreground">{meta.label}:</span>
                    <span>{meta.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
