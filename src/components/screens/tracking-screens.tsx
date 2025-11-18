import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Timeline, TimelineItem } from '../smartporters/timeline';
import { StatusChip } from '../smartporters/status-chip';
import { SystemBanner } from '../smartporters/system-banner';
import { MapPin, Phone, MessageSquare, Image as ImageIcon, Scale } from 'lucide-react';

interface TrackingScreensProps {
  language: 'en' | 'de';
}

const timelineItems: TimelineItem[] = [
  {
    id: '1',
    timestamp: '14:15',
    title: 'Picked up from Hotel',
    description: 'Driver collected bags from Maximilian Hotel',
    status: 'completed',
    metadata: [
      { label: 'Driver', value: 'Hans M.' },
      { label: 'Photo', value: 'Seal photo captured' },
    ],
  },
  {
    id: '2',
    timestamp: '14:45',
    title: 'Weighed & Tagged',
    description: 'Bags weighed and sealed',
    status: 'completed',
    metadata: [
      { label: 'Weight', value: '26.5kg (estimated: 25kg)' },
      { label: 'Status', value: 'TAGGED_AT_PICKUP' },
    ],
  },
  {
    id: '3',
    timestamp: '15:20',
    title: 'At Logistics Hub',
    description: 'Stored in secure facility',
    status: 'completed',
    metadata: [
      { label: 'Location', value: 'Rack A3, Slot 12' },
      { label: 'Token', value: 'ACTIVE' },
    ],
  },
  {
    id: '4',
    timestamp: '17:00',
    title: 'In Transit to Airport',
    description: 'En route to MUC Terminal 2',
    status: 'current',
  },
  {
    id: '5',
    timestamp: '17:45',
    title: 'Delivered to Airport',
    description: 'Ready for check-in',
    status: 'pending',
  },
];

export function TrackingScreens({ language }: TrackingScreensProps) {
  const [activeScreen, setActiveScreen] = useState('overview');

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap mb-6">
        {['overview', 'detail', 'driver-map', 'degraded', 'offline'].map((screen) => (
          <Button
            key={screen}
            variant={activeScreen === screen ? 'default' : 'outline'}
            onClick={() => setActiveScreen(screen)}
          >
            {screen.charAt(0).toUpperCase() + screen.slice(1).replace('-', ' ')}
          </Button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
          <h3 className="mb-4">Light Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h2>Track Booking</h2>
                  <p className="text-muted-foreground">SP-DEP-12345</p>
                </div>
                <StatusChip type="ttd" status="SOON" />
              </div>
              <div className="text-muted-foreground">
                LH1234 • MUC → DFW • Nov 20
              </div>
            </div>

            <div className="flex-1 p-4 overflow-auto">
              {activeScreen === 'overview' && (
                <div className="space-y-4">
                  <Card className="p-4 bg-brand-primary/10 border-brand-primary">
                    <h4 className="text-brand-primary mb-2">In Transit</h4>
                    <p className="text-muted-foreground">
                      Your bags are on the way to Munich Airport
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>ETA 17:00 at Terminal 2</span>
                    </div>
                  </Card>

                  <div>
                    <h4 className="mb-3">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <Phone className="w-4 h-4 mr-2" />
                        Call Driver
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Chat Support
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-3">Baggage Info</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Bags:</span>
                        <span>2 bags</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Weight:</span>
                        <span>26.5kg (actual)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tag Status:</span>
                        <StatusChip type="tag" status="TAGGED_AT_PICKUP" />
                      </div>
                      <div className="flex justify-between">
                        <span>Token:</span>
                        <StatusChip type="token" status="ACTIVE" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeScreen === 'detail' && (
                <div className="space-y-6">
                  <Timeline items={timelineItems} />
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <ImageIcon className="w-4 h-4" />
                      <h4>Seal Photo</h4>
                    </div>
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                      <span className="text-muted-foreground">Photo Preview</span>
                    </div>
                  </Card>
                  <Card className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Scale className="w-4 h-4" />
                      <h4>Weight Verification</h4>
                    </div>
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Estimated:</span>
                        <span>25.0kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Actual:</span>
                        <span>26.5kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Difference:</span>
                        <span className="text-warning">+1.5kg</span>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeScreen === 'driver-map' && (
                <div className="space-y-4">
                  <Card className="p-4">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                        <span>HM</span>
                      </div>
                      <div className="flex-1">
                        <h4>Hans M.</h4>
                        <p className="text-muted-foreground">Driver</p>
                        <div className="flex gap-2 mt-2">
                          <Button variant="outline" size="sm">
                            <Phone className="w-3 h-3 mr-1" />
                            Call
                          </Button>
                          <Button variant="outline" size="sm">
                            <MessageSquare className="w-3 h-3 mr-1" />
                            Chat
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <div className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 mx-auto mb-2 text-brand-primary" />
                      <p className="text-muted-foreground">Live Map</p>
                      <p className="text-muted-foreground">Driver location</p>
                    </div>
                  </div>

                  <Card className="p-4">
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Distance:</span>
                        <span>12.3 km</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ETA:</span>
                        <span className="text-brand-primary">25 minutes</span>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeScreen === 'degraded' && (
                <div className="space-y-4">
                  <SystemBanner type="maps-fallback" />
                  <Card className="p-4">
                    <h4 className="mb-2">Last Known Location</h4>
                    <p className="text-muted-foreground">
                      Logistics Hub, Munich
                    </p>
                    <p className="text-muted-foreground">
                      Updated: 15:20
                    </p>
                  </Card>
                </div>
              )}

              {activeScreen === 'offline' && (
                <div className="space-y-4">
                  <SystemBanner type="offline" />
                  <Card className="p-4">
                    <h4 className="mb-2">Cached Data</h4>
                    <p className="text-muted-foreground">
                      Last synced: 15:30
                    </p>
                  </Card>
                  <Timeline items={timelineItems.slice(0, 3)} />
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="dark">
          <h3 className="mb-4">Dark Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h2>Track Booking</h2>
                  <p className="text-muted-foreground">SP-DEP-12345</p>
                </div>
                <StatusChip type="ttd" status="SOON" />
              </div>
            </div>

            <div className="flex-1 p-4 overflow-auto">
              {activeScreen === 'detail' && (
                <Timeline items={timelineItems} />
              )}
            </div>
          </Card>
        </div>

        <div>
          <h3 className="mb-4">Features</h3>
          <div className="space-y-4">
            <Card className="p-4">
              <h4 className="mb-2">Tracking States</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Overview with status</li>
                <li>✓ Detailed timeline</li>
                <li>✓ Seal photos & metadata</li>
                <li>✓ Weight verification</li>
                <li>✓ Rack/slot location</li>
                <li>✓ Token session status</li>
                <li>✓ Driver live map</li>
                <li>✓ Contact driver actions</li>
                <li>✓ Degraded mode fallback</li>
                <li>✓ Offline cached data</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">Status Chips</h4>
              <div className="space-y-2">
                <StatusChip type="tag" status="TAGGED_AT_PICKUP" />
                <StatusChip type="tag" status="TAGGED_AT_HOTEL" />
                <StatusChip type="tag" status="PRINT_AT_AIRPORT" />
                <StatusChip type="token" status="ACTIVE" />
                <StatusChip type="token" status="GRANTED" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
