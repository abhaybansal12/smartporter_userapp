import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Stepper } from '../smartporters/stepper';
import { TimeslotGrid } from '../smartporters/timeslot-grid';
import { PriceBreakdown } from '../smartporters/price-breakdown';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Check } from 'lucide-react';

interface BookArrivalScreensProps {
  language: 'en' | 'de';
}

const steps = [
  { id: '1', label: 'Flight' },
  { id: '2', label: 'Delivery' },
  { id: '3', label: 'Time' },
  { id: '4', label: 'Price' },
  { id: '5', label: 'Payment' },
  { id: '6', label: 'Confirm' },
];

const timeSlots = [
  { id: '1', time: '20:00', duration: 60, flexibility: 30, available: true, price: '€39' },
  { id: '2', time: '21:00', duration: 60, flexibility: 30, available: true, price: '€39' },
  { id: '3', time: '22:00', duration: 90, flexibility: 45, available: true, price: '€35' },
];

export function BookArrivalScreens({ language }: BookArrivalScreensProps) {
  const [activeScreen, setActiveScreen] = useState('a1-flight');
  const [selectedSlot, setSelectedSlot] = useState<string>();

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap mb-6">
        {['a1-flight', 'a2-delivery', 'a3-timeslot', 'a4-price', 'a5-payment', 'a6-review', 'a7-confirmed'].map((screen) => (
          <Button
            key={screen}
            variant={activeScreen === screen ? 'default' : 'outline'}
            onClick={() => setActiveScreen(screen)}
            size="sm"
          >
            {screen.toUpperCase()}
          </Button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="mb-4">Light Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <h2>Book Arrival</h2>
              <p className="text-muted-foreground">Airport → Destination</p>
            </div>

            <div className="p-4">
              <Stepper 
                steps={steps} 
                currentStep={activeScreen.startsWith('a1') ? 0 : activeScreen.startsWith('a2') ? 1 : activeScreen.startsWith('a3') ? 2 : activeScreen.startsWith('a4') ? 3 : activeScreen.startsWith('a5') ? 4 : 5} 
                className="mb-6"
              />
            </div>

            <div className="flex-1 p-4 overflow-auto">
              {activeScreen === 'a1-flight' && (
                <div className="space-y-4">
                  <h3>Arrival Flight</h3>
                  <div>
                    <Label>Flight Number</Label>
                    <Input placeholder="AA4567" />
                  </div>
                  <div>
                    <Label>Arrival Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>Arrival Airport</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select airport" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="muc">Munich (MUC)</SelectItem>
                        <SelectItem value="fra">Frankfurt (FRA)</SelectItem>
                        <SelectItem value="ber">Berlin (BER)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {activeScreen === 'a2-delivery' && (
                <div className="space-y-4">
                  <h3>Delivery Address</h3>
                  <div>
                    <Label>Address Line 1</Label>
                    <Input placeholder="456 Oak Avenue" />
                  </div>
                  <div>
                    <Label>Address Line 2</Label>
                    <Input placeholder="Suite 12" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>City</Label>
                      <Input placeholder="Munich" />
                    </div>
                    <div>
                      <Label>Postal Code</Label>
                      <Input placeholder="80331" />
                    </div>
                  </div>
                  <div>
                    <Label>Delivery Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hotel">Hotel</SelectItem>
                        <SelectItem value="home">Home</SelectItem>
                        <SelectItem value="office">Office</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {activeScreen === 'a3-timeslot' && (
                <div className="space-y-4">
                  <h3>Delivery Window</h3>
                  <TimeslotGrid 
                    date="Nov 20, 2025"
                    slots={timeSlots}
                    selectedSlotId={selectedSlot}
                    onSelectSlot={setSelectedSlot}
                  />
                </div>
              )}

              {activeScreen === 'a4-price' && (
                <div className="space-y-4">
                  <PriceBreakdown
                    items={[
                      { label: 'Airport Collection', amount: '€29.00' },
                      { label: 'Delivery Service', amount: '€15.00' },
                      { label: 'Evening delivery', amount: '€5.00' },
                    ]}
                    subtotal="€49.00"
                    tax={{ label: 'VAT (19%)', amount: '€9.31' }}
                    total="€58.31"
                  />
                </div>
              )}

              {activeScreen === 'a7-confirmed' && (
                <div className="flex flex-col items-center justify-center text-center space-y-6 py-8">
                  <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center">
                    <Check className="w-8 h-8 text-success-foreground" />
                  </div>
                  <div>
                    <h2>Booking Confirmed!</h2>
                    <p className="text-muted-foreground">
                      Booking ID: SP-ARR-67890
                    </p>
                  </div>
                  <Card className="p-4 w-full">
                    <h4 className="mb-2">Next Steps</h4>
                    <ul className="text-left space-y-2 text-muted-foreground">
                      <li>• Collect bags at baggage claim</li>
                      <li>• Find our collection point</li>
                      <li>• Bags delivered to your address</li>
                    </ul>
                  </Card>
                </div>
              )}
            </div>

            {!activeScreen.startsWith('a7') && (
              <div className="p-4 border-t flex gap-2">
                <Button variant="outline" className="flex-1">Back</Button>
                <Button className="flex-1 bg-brand-primary hover:bg-brand-primary/90">
                  Continue
                </Button>
              </div>
            )}
          </Card>
        </div>

        <div>
          <h3 className="mb-4">Flow Features</h3>
          <div className="space-y-4">
            <Card className="p-4">
              <h4 className="mb-2">Arrival Flow</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ A1: Flight details input</li>
                <li>✓ A2: Delivery address</li>
                <li>✓ A3: Time slot selection</li>
                <li>✓ A4: Price breakdown</li>
                <li>✓ A5: Payment methods</li>
                <li>✓ A6: Review booking</li>
                <li>✓ A7: Confirmation + ID</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
