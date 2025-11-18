import React, { useState } from 'react';
import { Camera, Upload, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { cn } from '../ui/utils';

interface BCBPScannerProps {
  onScan?: (data: string) => void;
  onManualEntry?: () => void;
  className?: string;
}

export function BCBPScanner({ onScan, onManualEntry, className }: BCBPScannerProps) {
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    setScanning(true);
    // Simulate scan
    setTimeout(() => {
      setScanning(false);
      onScan?.('LH1234-20251120-MUCDFW');
    }, 2000);
  };

  return (
    <Card className={cn('p-6', className)}>
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-full aspect-[4/3] bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
          {scanning ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-full h-1 bg-brand-primary animate-pulse" />
              <span className="absolute">Scanning...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <Camera className="w-16 h-16 text-muted-foreground" />
              <p className="text-muted-foreground">
                Position your boarding pass in the frame
              </p>
            </div>
          )}
        </div>

        <div className="flex items-start gap-2 p-3 bg-info/10 rounded-lg text-info w-full">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          <p className="text-left">
            Scan your mobile or paper boarding pass. We'll extract your flight details automatically.
          </p>
        </div>

        <div className="flex gap-3 w-full">
          <Button 
            onClick={handleScan} 
            disabled={scanning}
            className="flex-1 bg-brand-primary hover:bg-brand-primary/90"
          >
            <Camera className="w-4 h-4 mr-2" />
            {scanning ? 'Scanning...' : 'Scan Boarding Pass'}
          </Button>
          <Button 
            variant="outline"
            onClick={onManualEntry}
            className="flex-1"
          >
            Enter Manually
          </Button>
        </div>

        <Button variant="ghost" className="w-full">
          <Upload className="w-4 h-4 mr-2" />
          Upload from Gallery
        </Button>
      </div>
    </Card>
  );
}
