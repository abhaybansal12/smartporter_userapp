import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Plane, Home as HomeIcon, Luggage, Calendar, MapPin, QrCode, AlertCircle } from 'lucide-react';
import { StatusChip } from '../smartporters/status-chip';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

interface HomeScreensProps {
  language: 'en' | 'de';
}

export function HomeScreens({ language }: HomeScreensProps) {
  const [activeScreen, setActiveScreen] = useState('empty');

  const t = {
    en: {
      title: 'Home',
      noBookings: 'No Bookings Yet',
      noBookingsDesc: 'Book your first baggage delivery',
      bookNow: 'Book Now',
      upcoming: 'Upcoming Booking',
      announcements: 'Announcements',
    },
    de: {
      title: 'Startseite',
      noBookings: 'Noch keine Buchungen',
      noBookingsDesc: 'Buchen Sie Ihre erste Gepäcklieferung',
      bookNow: 'Jetzt buchen',
      upcoming: 'Bevorstehende Buchung',
      announcements: 'Ankündigungen',
    },
  };

  const text = t[language];

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap mb-6">
        {['empty', 'upcoming', 'announcements'].map((screen) => (
          <Button
            key={screen}
            variant={activeScreen === screen ? 'default' : 'outline'}
            onClick={() => setActiveScreen(screen)}
          >
            {screen.charAt(0).toUpperCase() + screen.slice(1)}
          </Button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Light Mode */}
        <div>
          <h3 className="mb-4">Light Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            {/* Header */}
            <div className="p-4 border-b flex items-center justify-between">
              <h2>{text.title}</h2>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <QrCode className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-4">
              {activeScreen === 'empty' && (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                    <Luggage className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <div>
                    <h3>{text.noBookings}</h3>
                    <p className="text-muted-foreground">{text.noBookingsDesc}</p>
                  </div>
                  <Button className="bg-brand-primary hover:bg-brand-primary/90">
                    <Plane className="w-4 h-4 mr-2" />
                    {text.bookNow}
                  </Button>
                </div>
              )}

              {activeScreen === 'upcoming' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-4">{text.upcoming}</h3>
                    <Card className="p-4 border-brand-primary border-2">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Plane className="w-4 h-4 text-brand-primary" />
                            <span>LH1234 • MUC → DFW</span>
                          </div>
                          <p className="text-muted-foreground">Departure</p>
                        </div>
                        <StatusChip type="ttd" status="SOON" />
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>Nov 20, 2025 • 14:30-15:00</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>Maximilian Hotel, Munich</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Luggage className="w-4 h-4" />
                          <span>2 bags • 35kg total</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1">
                          View Details
                        </Button>
                        <Button className="flex-1 bg-brand-primary hover:bg-brand-primary/90">
                          Track
                        </Button>
                      </div>
                    </Card>
                  </div>

                  <div>
                    <h4 className="mb-3">Quick Actions</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <Card className="p-4 text-center cursor-pointer hover:bg-accent">
                        <Plane className="w-6 h-6 mx-auto mb-2 text-brand-primary" />
                        <span>New Booking</span>
                      </Card>
                      <Card className="p-4 text-center cursor-pointer hover:bg-accent">
                        <QrCode className="w-6 h-6 mx-auto mb-2 text-brand-primary" />
                        <span>Scan QR</span>
                      </Card>
                    </div>
                  </div>
                </div>
              )}

              {activeScreen === 'announcements' && (
                <div className="space-y-4">
                  <Alert className="border-info bg-info/10">
                    <AlertCircle className="h-4 w-4 text-info" />
                    <AlertTitle className="text-info">New Feature</AlertTitle>
                    <AlertDescription className="text-info">
                      Track your bags in real-time with our new live tracking feature.
                    </AlertDescription>
                  </Alert>

                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Service Update</AlertTitle>
                    <AlertDescription>
                      We now offer same-day delivery for select airports. Check availability during booking.
                    </AlertDescription>
                  </Alert>

                  <div>
                    <h3 className="mb-4">{text.upcoming}</h3>
                    <Card className="p-4 border-brand-primary border-2">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Plane className="w-4 h-4 text-brand-primary" />
                            <span>LH1234 • MUC → DFW</span>
                          </div>
                          <p className="text-muted-foreground">Departure</p>
                        </div>
                        <StatusChip type="ttd" status="NORMAL" />
                      </div>
                      
                      <Button className="w-full bg-brand-primary hover:bg-brand-primary/90">
                        Track
                      </Button>
                    </Card>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Navigation */}
            <div className="border-t p-2">
              <div className="grid grid-cols-5 gap-1">
                <Button variant="ghost" className="flex-col h-auto py-2">
                  <HomeIcon className="w-5 h-5 mb-1 text-brand-primary" />
                  <span className="text-brand-primary">Home</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto py-2 text-muted-foreground">
                  <Plane className="w-5 h-5 mb-1" />
                  <span>Book</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto py-2 text-muted-foreground">
                  <MapPin className="w-5 h-5 mb-1" />
                  <span>Track</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto py-2 text-muted-foreground">
                  <AlertCircle className="w-5 h-5 mb-1" />
                  <span>Support</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto py-2 text-muted-foreground">
                  <Luggage className="w-5 h-5 mb-1" />
                  <span>Profile</span>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Dark Mode */}
        <div className="dark">
          <h3 className="mb-4">Dark Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b flex items-center justify-between">
              <h2>{text.title}</h2>
              <Button variant="ghost" size="icon">
                <QrCode className="w-5 h-5" />
              </Button>
            </div>

            <div className="flex-1 p-4">
              {activeScreen === 'upcoming' && (
                <div className="space-y-4">
                  <div>
                    <h3 className="mb-4">{text.upcoming}</h3>
                    <Card className="p-4 border-brand-primary border-2">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Plane className="w-4 h-4 text-brand-primary" />
                            <span>LH1234 • MUC → DFW</span>
                          </div>
                          <p className="text-muted-foreground">Departure</p>
                        </div>
                        <StatusChip type="ttd" status="SOON" />
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>Nov 20, 2025 • 14:30-15:00</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>Maximilian Hotel, Munich</span>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button variant="outline" className="flex-1">
                          View Details
                        </Button>
                        <Button className="flex-1 bg-brand-primary hover:bg-brand-primary/90">
                          Track
                        </Button>
                      </div>
                    </Card>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t p-2">
              <div className="grid grid-cols-5 gap-1">
                <Button variant="ghost" className="flex-col h-auto py-2">
                  <HomeIcon className="w-5 h-5 mb-1 text-brand-primary" />
                  <span className="text-brand-primary">Home</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto py-2 text-muted-foreground">
                  <Plane className="w-5 h-5 mb-1" />
                  <span>Book</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto py-2 text-muted-foreground">
                  <MapPin className="w-5 h-5 mb-1" />
                  <span>Track</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto py-2 text-muted-foreground">
                  <AlertCircle className="w-5 h-5 mb-1" />
                  <span>Support</span>
                </Button>
                <Button variant="ghost" className="flex-col h-auto py-2 text-muted-foreground">
                  <Luggage className="w-5 h-5 mb-1" />
                  <span>Profile</span>
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* States */}
        <div>
          <h3 className="mb-4">States & Variants</h3>
          <div className="space-y-4">
            <Card className="p-4">
              <h4 className="mb-2">Screen States</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Empty state with CTA</li>
                <li>✓ Upcoming booking card</li>
                <li>✓ TTD status chips</li>
                <li>✓ Quick actions grid</li>
                <li>✓ Announcement banners</li>
                <li>✓ Bottom navigation</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">i18n Keys</h4>
              <ul className="space-y-1">
                <li className="font-mono">home.noBookings.title</li>
                <li className="font-mono">home.upcoming.label</li>
                <li className="font-mono">home.quickActions.book</li>
                <li className="font-mono">nav.home</li>
                <li className="font-mono">nav.book</li>
                <li className="font-mono">nav.track</li>
                <li className="font-mono">nav.support</li>
                <li className="font-mono">nav.profile</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
