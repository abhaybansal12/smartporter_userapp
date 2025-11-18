import React, { useState } from 'react';
import { Clock } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { cn } from '../ui/utils';

interface TimeSlot {
  id: string;
  time: string;
  duration: number; // in minutes
  flexibility: number; // in minutes
  available: boolean;
  price?: string;
}

interface TimeslotGridProps {
  date: string;
  slots: TimeSlot[];
  selectedSlotId?: string;
  onSelectSlot?: (slotId: string) => void;
  className?: string;
}

export function TimeslotGrid({ date, slots, selectedSlotId, onSelectSlot, className }: TimeslotGridProps) {
  return (
    <div className={cn('space-y-4', className)}>
      <div className="flex items-center gap-2 text-muted-foreground">
        <Clock className="w-4 h-4" />
        <span>{date}</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {slots.map((slot) => (
          <Card
            key={slot.id}
            className={cn(
              'p-4 cursor-pointer transition-all hover:shadow-md',
              !slot.available && 'opacity-50 cursor-not-allowed',
              selectedSlotId === slot.id && 'ring-2 ring-brand-primary bg-brand-primary/5'
            )}
            onClick={() => slot.available && onSelectSlot?.(slot.id)}
          >
            <div className="space-y-1">
              <div className={cn(
                selectedSlotId === slot.id && 'text-brand-primary'
              )}>
                {slot.time}
              </div>
              <div className="text-muted-foreground">
                {slot.duration}min window
              </div>
              {slot.flexibility > 0 && (
                <div className="text-muted-foreground">
                  ±{slot.flexibility}min flex
                </div>
              )}
              {slot.price && (
                <div className="text-success">
                  {slot.price}
                </div>
              )}
              {!slot.available && (
                <div className="text-danger">
                  Unavailable
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
