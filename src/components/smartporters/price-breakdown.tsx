import React from 'react';
import { Card } from '../ui/card';
import { Separator } from '../ui/separator';
import { Badge } from '../ui/badge';
import { cn } from '../ui/utils';

interface PriceItem {
  label: string;
  amount: string;
  description?: string;
}

interface PriceBreakdownProps {
  items: PriceItem[];
  subtotal: string;
  discount?: { code: string; amount: string };
  tax?: { label: string; amount: string };
  total: string;
  currency?: string;
  className?: string;
}

export function PriceBreakdown({
  items,
  subtotal,
  discount,
  tax,
  total,
  currency = 'EUR',
  className
}: PriceBreakdownProps) {
  return (
    <Card className={cn('p-4', className)}>
      <h4 className="mb-4">Price Breakdown</h4>
      
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div>{item.label}</div>
                {item.description && (
                  <div className="text-muted-foreground">
                    {item.description}
                  </div>
                )}
              </div>
              <div>{item.amount}</div>
            </div>
          </div>
        ))}

        <Separator />

        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{subtotal}</span>
        </div>

        {discount && (
          <div className="flex justify-between items-center text-success">
            <div className="flex items-center gap-2">
              <span>Discount</span>
              <Badge variant="outline" className="border-success text-success">
                {discount.code}
              </Badge>
            </div>
            <span>-{discount.amount}</span>
          </div>
        )}

        {tax && (
          <div className="flex justify-between text-muted-foreground">
            <span>{tax.label}</span>
            <span>{tax.amount}</span>
          </div>
        )}

        <Separator />

        <div className="flex justify-between items-baseline">
          <span>Total</span>
          <div className="text-right">
            <div className="text-brand-primary">{total}</div>
            <div className="text-muted-foreground">{currency}</div>
          </div>
        </div>
      </div>
    </Card>
  );
}
