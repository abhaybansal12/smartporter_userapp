import React from 'react';
import { cn } from '../ui/utils';

export type TTDStatus = 'URGENT' | 'SOON' | 'NORMAL';
export type TagStatus = 'TAGGED_AT_PICKUP' | 'TAGGED_AT_HOTEL' | 'PRINT_AT_AIRPORT';
export type ClaimStatus = 'NEW' | 'REVIEW' | 'APPROVED' | 'REJECTED' | 'PAID';
export type TokenSessionStatus = 'REQUESTED' | 'GRANTED' | 'ACTIVE' | 'CLOSED';

interface StatusChipProps {
  type: 'ttd' | 'tag' | 'claim' | 'token';
  status: TTDStatus | TagStatus | ClaimStatus | TokenSessionStatus;
  className?: string;
}

const ttdConfig: Record<TTDStatus, { label: string; className: string }> = {
  URGENT: { label: 'Urgent', className: 'bg-ttd-urgent text-ttd-urgent-foreground' },
  SOON: { label: 'Soon', className: 'bg-ttd-soon text-ttd-soon-foreground' },
  NORMAL: { label: 'On Time', className: 'bg-ttd-normal text-ttd-normal-foreground' },
};

const tagConfig: Record<TagStatus, { label: string; className: string }> = {
  TAGGED_AT_PICKUP: { label: 'Tagged at Pickup', className: 'bg-success text-success-foreground' },
  TAGGED_AT_HOTEL: { label: 'Tagged at Hotel', className: 'bg-info text-info-foreground' },
  PRINT_AT_AIRPORT: { label: 'Print at Airport', className: 'bg-warning text-warning-foreground' },
};

const claimConfig: Record<ClaimStatus, { label: string; className: string }> = {
  NEW: { label: 'New', className: 'bg-info text-info-foreground' },
  REVIEW: { label: 'In Review', className: 'bg-warning text-warning-foreground' },
  APPROVED: { label: 'Approved', className: 'bg-success text-success-foreground' },
  REJECTED: { label: 'Rejected', className: 'bg-danger text-danger-foreground' },
  PAID: { label: 'Paid', className: 'bg-muted text-muted-foreground' },
};

const tokenConfig: Record<TokenSessionStatus, { label: string; className: string }> = {
  REQUESTED: { label: 'Requested', className: 'bg-muted text-muted-foreground' },
  GRANTED: { label: 'Granted', className: 'bg-info text-info-foreground' },
  ACTIVE: { label: 'Active', className: 'bg-success text-success-foreground' },
  CLOSED: { label: 'Closed', className: 'bg-border text-foreground' },
};

export function StatusChip({ type, status, className }: StatusChipProps) {
  let config;
  
  if (type === 'ttd') {
    config = ttdConfig[status as TTDStatus];
  } else if (type === 'tag') {
    config = tagConfig[status as TagStatus];
  } else if (type === 'claim') {
    config = claimConfig[status as ClaimStatus];
  } else {
    config = tokenConfig[status as TokenSessionStatus];
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
