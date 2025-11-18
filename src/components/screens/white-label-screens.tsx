import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Check, AlertCircle, ExternalLink } from 'lucide-react';

interface WhiteLabelScreensProps {
  language: 'en' | 'de';
}

export function WhiteLabelScreens({ language }: WhiteLabelScreensProps) {
  const [activeScreen, setActiveScreen] = useState('theme');

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap mb-6">
        {['theme', 'compact-booking', 'confirmation', 'error'].map((screen) => (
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
          <h3 className="mb-4">Hotel Partner Theme</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col" style={{
            '--brand-primary': '#8B5CF6',
            '--brand-primary-foreground': '#ffffff',
          } as React.CSSProperties}>
            <div className="p-4 border-b" style={{ backgroundColor: '#8B5CF6', color: 'white' }}>
              <h2>Maximilian Hotel</h2>
              <p className="opacity-90">Premium Baggage Service</p>
            </div>

            <div className="flex-1 p-4 overflow-auto">
              {activeScreen === 'theme' && (
                <div className="space-y-4">
                  <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg">
                    <h4 className="mb-2">Custom Branding</h4>
                    <p className="text-muted-foreground">
                      White-label solution with partner branding, colors, and logo.
                    </p>
                  </div>

                  <Card className="p-4">
                    <h4 className="mb-3">Theme Settings</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Primary Color</Label>
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-10 rounded" style={{ backgroundColor: '#8B5CF6' }} />
                          <span>#8B5CF6</span>
                        </div>
                      </div>
                      <div>
                        <Label>Logo URL</Label>
                        <Input value="https://hotel.com/logo.png" readOnly />
                      </div>
                      <div>
                        <Label>Partner Name</Label>
                        <Input value="Maximilian Hotel" readOnly />
                      </div>
                    </div>
                  </Card>

                  <Button className="w-full" style={{ backgroundColor: '#8B5CF6' }}>
                    Continue with Hotel Branding
                  </Button>
                </div>
              )}

              {activeScreen === 'compact-booking' && (
                <div className="space-y-4">
                  <h3>Quick Booking</h3>
                  <p className="text-muted-foreground">
                    Streamlined booking flow for hotel guests
                  </p>

                  <Card className="p-4">
                    <h4 className="mb-3">Guest Information</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Room Number</Label>
                        <Input placeholder="402" />
                      </div>
                      <div>
                        <Label>Guest Name</Label>
                        <Input placeholder="Auto-filled from PMS" value="John Doe" readOnly />
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Flight Details</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Flight Number</Label>
                        <Input placeholder="LH1234" />
                      </div>
                      <div>
                        <Label>Departure Time</Label>
                        <Input type="time" />
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span>Service Fee</span>
                      <span className="text-xl" style={{ color: '#8B5CF6' }}>€45.00</span>
                    </div>
                    <p className="text-muted-foreground">
                      Charged to room 402
                    </p>
                  </Card>

                  <Button className="w-full" style={{ backgroundColor: '#8B5CF6' }}>
                    Confirm Booking
                  </Button>
                </div>
              )}

              {activeScreen === 'confirmation' && (
                <div className="flex flex-col items-center justify-center text-center space-y-6 py-8">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#8B5CF6' }}>
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2>Booking Confirmed</h2>
                    <p className="text-muted-foreground">SP-DEP-HOTEL-12345</p>
                  </div>
                  <Card className="p-4 w-full">
                    <h4 className="mb-2">Pickup Details</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>Tomorrow at 14:00</p>
                      <p>Hotel Lobby</p>
                      <p>Driver will contact you</p>
                    </div>
                  </Card>
                  <div className="space-y-2 w-full">
                    <Button className="w-full" style={{ backgroundColor: '#8B5CF6' }}>
                      Track Booking
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => window.close()}>
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Return to Hotel Portal
                    </Button>
                  </div>
                </div>
              )}

              {activeScreen === 'error' && (
                <div className="flex flex-col items-center justify-center text-center space-y-6 py-8">
                  <div className="w-16 h-16 rounded-full bg-danger/10 flex items-center justify-center">
                    <AlertCircle className="w-8 h-8 text-danger" />
                  </div>
                  <div>
                    <h2>Booking Failed</h2>
                    <p className="text-muted-foreground">
                      Unable to process your request
                    </p>
                  </div>
                  <Card className="p-4 w-full bg-danger/10">
                    <p className="text-danger">
                      Session expired or invalid booking parameters
                    </p>
                  </Card>
                  <div className="space-y-2 w-full">
                    <Button className="w-full" style={{ backgroundColor: '#8B5CF6' }}>
                      Try Again
                    </Button>
                    <Button variant="outline" className="w-full">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Contact Hotel Front Desk
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div>
          <h3 className="mb-4">Expo Partner Theme</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col" style={{
            '--brand-primary': '#10B981',
            '--brand-primary-foreground': '#ffffff',
          } as React.CSSProperties}>
            <div className="p-4 border-b" style={{ backgroundColor: '#10B981', color: 'white' }}>
              <h2>TechExpo 2025</h2>
              <p className="opacity-90">Exhibitor Baggage Service</p>
            </div>

            <div className="flex-1 p-4">
              {activeScreen === 'compact-booking' && (
                <div className="space-y-4">
                  <h3>Equipment Delivery</h3>

                  <Card className="p-4">
                    <h4 className="mb-3">Exhibitor Details</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Booth Number</Label>
                        <Input placeholder="A-123" />
                      </div>
                      <div>
                        <Label>Company Name</Label>
                        <Input placeholder="Auto-filled" value="Acme Corp" readOnly />
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Items</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Number of Cases</Label>
                        <Input type="number" placeholder="5" />
                      </div>
                      <div>
                        <Label>Total Weight (kg)</Label>
                        <Input type="number" placeholder="120" />
                      </div>
                    </div>
                  </Card>

                  <Button className="w-full" style={{ backgroundColor: '#10B981' }}>
                    Schedule Delivery
                  </Button>
                </div>
              )}

              {activeScreen === 'confirmation' && (
                <div className="flex flex-col items-center justify-center text-center space-y-6 py-8">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: '#10B981' }}>
                    <Check className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h2>Delivery Scheduled</h2>
                    <p className="text-muted-foreground">EXPO-DEL-67890</p>
                  </div>
                  <Card className="p-4 w-full">
                    <h4 className="mb-2">Delivery to Booth A-123</h4>
                    <p className="text-muted-foreground">Tomorrow 09:00-11:00</p>
                  </Card>
                  <Button className="w-full" style={{ backgroundColor: '#10B981' }}>
                    Return to Exhibitor Portal
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div>
          <h3 className="mb-4">Features</h3>
          <div className="space-y-4">
            <Card className="p-4">
              <h4 className="mb-2">White-Label Capabilities</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Custom theme colors</li>
                <li>✓ Partner logo & branding</li>
                <li>✓ Compact booking flow</li>
                <li>✓ Pre-filled guest data</li>
                <li>✓ Room/booth charge integration</li>
                <li>✓ Custom confirmation</li>
                <li>✓ Callback URL support</li>
                <li>✓ Error handling with redirect</li>
                <li>✓ Session management</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">Integration Points</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Hotel PMS integration</li>
                <li>• Expo exhibitor systems</li>
                <li>• Room/booth charging</li>
                <li>• Guest data prefill</li>
                <li>• Booking callbacks</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">Use Cases</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Hotel concierge booking</li>
                <li>• Expo equipment delivery</li>
                <li>• Corporate travel booking</li>
                <li>• Partner portal embedding</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
