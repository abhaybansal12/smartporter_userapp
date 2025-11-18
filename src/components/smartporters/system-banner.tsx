import React from 'react';
import { AlertCircle, WifiOff, MapPin, Bell, Info } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { cn } from '../ui/utils';

export type BannerType = 'sita-down' | 'maps-fallback' | 'notifications-queued' | 'offline' | 'info';

interface SystemBannerProps {
  type: BannerType;
  title?: string;
  message?: string;
  className?: string;
}

const bannerConfig: Record<BannerType, { icon: React.ElementType; variant: 'default' | 'destructive' }> = {
  'sita-down': { icon: AlertCircle, variant: 'destructive' },
  'maps-fallback': { icon: MapPin, variant: 'default' },
  'notifications-queued': { icon: Bell, variant: 'default' },
  'offline': { icon: WifiOff, variant: 'destructive' },
  'info': { icon: Info, variant: 'default' },
};

export function SystemBanner({ type, title, message, className }: SystemBannerProps) {
  const config = bannerConfig[type];
  const Icon = config.icon;

  const defaultTitles: Record<BannerType, string> = {
    'sita-down': 'Flight Data Unavailable',
    'maps-fallback': 'Using Fallback Map',
    'notifications-queued': 'Notifications Queued',
    'offline': 'You\'re Offline',
    'info': 'Information',
  };

  const defaultMessages: Record<BannerType, string> = {
    'sita-down': 'Flight verification is temporarily unavailable. You can enter your flight details manually.',
    'maps-fallback': 'Interactive maps are unavailable. Using static location display.',
    'notifications-queued': 'Your notifications will be sent when connection is restored.',
    'offline': 'Some features may be limited. Changes will sync when you\'re back online.',
    'info': '',
  };

  return (
    <Alert variant={config.variant} className={cn('mb-4', className)}>
      <Icon className="h-4 w-4" />
      <AlertTitle>{title || defaultTitles[type]}</AlertTitle>
      <AlertDescription>
        {message || defaultMessages[type]}
      </AlertDescription>
    </Alert>
  );
}
