import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Stepper } from '../smartporters/stepper';
import { BCBPScanner } from '../smartporters/bcbp-scanner';
import { TimeslotGrid } from '../smartporters/timeslot-grid';
import { PriceBreakdown } from '../smartporters/price-breakdown';
import { SystemBanner } from '../smartporters/system-banner';
import { StatusChip } from '../smartporters/status-chip';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { MapPin, Camera, Check, CreditCard, AlertCircle } from 'lucide-react';

interface BookDepartureScreensProps {
  language: 'en' | 'de';
}

const steps = [
  { id: '1', label: 'Flight' },
  { id: '2', label: 'Pickup' },
  { id: '3', label: 'Bags' },
  { id: '4', label: 'Time' },
  { id: '5', label: 'Price' },
  { id: '6', label: 'Payment' },
  { id: '7', label: 'Confirm' },
];

const timeSlots = [
  { id: '1', time: '14:00', duration: 30, flexibility: 15, available: true, price: '€49' },
  { id: '2', time: '15:00', duration: 30, flexibility: 15, available: true, price: '€49' },
  { id: '3', time: '16:00', duration: 60, flexibility: 30, available: true, price: '€45' },
  { id: '4', time: '17:00', duration: 60, flexibility: 30, available: false },
];

export function BookDepartureScreens({ language }: BookDepartureScreensProps) {
  const [activeScreen, setActiveScreen] = useState('d1-scan');
  const [selectedSlot, setSelectedSlot] = useState<string>();

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap mb-6">
        {['d1-scan', 'd1-manual', 'd1-degraded', 'd2-pickup', 'd3-bags', 'd4-timeslot', 'd5-price', 'd6-payment', 'd7-review', 'd8-confirmed'].map((screen) => (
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

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Light Mode */}
        <div>
          <h3 className="mb-4">Light Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <h2>Book Departure</h2>
              <p className="text-muted-foreground">Home/Hotel → Airport</p>
            </div>

            <div className="p-4">
              <Stepper 
                steps={steps} 
                currentStep={activeScreen.startsWith('d1') ? 0 : activeScreen.startsWith('d2') ? 1 : activeScreen.startsWith('d3') ? 2 : activeScreen.startsWith('d4') ? 3 : activeScreen.startsWith('d5') ? 4 : activeScreen.startsWith('d6') ? 5 : activeScreen.startsWith('d7') ? 6 : 7} 
                className="mb-6"
              />
            </div>

            <div className="flex-1 p-4 overflow-auto">
              {activeScreen === 'd1-scan' && (
                <div className="space-y-4">
                  <BCBPScanner 
                    onScan={() => {}}
                    onManualEntry={() => setActiveScreen('d1-manual')}
                  />
                </div>
              )}

              {activeScreen === 'd1-manual' && (
                <div className="space-y-4">
                  <h3>Enter Flight Details</h3>
                  <div>
                    <Label>Airline</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select airline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="lh">Lufthansa</SelectItem>
                        <SelectItem value="aa">American Airlines</SelectItem>
                        <SelectItem value="ua">United Airlines</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Flight Number</Label>
                    <Input placeholder="LH1234" />
                  </div>
                  <div>
                    <Label>Departure Date</Label>
                    <Input type="date" />
                  </div>
                  <div>
                    <Label>PNR (Optional)</Label>
                    <Input placeholder="ABC123" />
                  </div>
                </div>
              )}

              {activeScreen === 'd1-degraded' && (
                <div className="space-y-4">
                  <SystemBanner type="sita-down" />
                  <h3>Enter Flight Details</h3>
                  <div className="space-y-4">
                    <div>
                      <Label>Flight Number</Label>
                      <Input placeholder="LH1234" />
                    </div>
                    <div>
                      <Label>Departure Date</Label>
                      <Input type="date" />
                    </div>
                  </div>
                  <div className="p-3 bg-warning/10 rounded-lg flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-warning mt-0.5" />
                    <div>
                      <p className="text-warning">Manual verification required</p>
                      <p className="text-muted-foreground">
                        Your baggage tag will be available for printing at the airport.
                      </p>
                      <StatusChip type="tag" status="PRINT_AT_AIRPORT" className="mt-2" />
                    </div>
                  </div>
                </div>
              )}

              {activeScreen === 'd2-pickup' && (
                <div className="space-y-4">
                  <h3>Pickup Location</h3>
                  <div>
                    <Label>Address Line 1</Label>
                    <Input placeholder="123 Main Street" />
                  </div>
                  <div>
                    <Label>Address Line 2</Label>
                    <Input placeholder="Apt 4B" />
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
                    <Label>Location Type</Label>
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
                  <div>
                    <Label>Special Instructions</Label>
                    <Textarea placeholder="e.g., Ask concierge, Room 402" />
                  </div>
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-muted-foreground">Map Preview</p>
                    </div>
                  </div>
                </div>
              )}

              {activeScreen === 'd3-bags' && (
                <div className="space-y-4">
                  <h3>Baggage Details</h3>
                  <div>
                    <Label>Number of Bags</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select count" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map(n => (
                          <SelectItem key={n} value={n.toString()}>{n} bag{n > 1 ? 's' : ''}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Estimated Total Weight (kg)</Label>
                    <Input type="number" placeholder="25" />
                  </div>
                  <div className="space-y-2">
                    <Label>Special Items</Label>
                    <Card className="p-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" />
                        <span>Oversize baggage</span>
                      </label>
                    </Card>
                    <Card className="p-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" />
                        <span>Fragile items</span>
                      </label>
                    </Card>
                  </div>
                  <div>
                    <Label>Bag Photos (Optional, up to 3)</Label>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="aspect-square bg-muted rounded-lg flex items-center justify-center cursor-pointer hover:bg-muted/80">
                        <Camera className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div className="aspect-square bg-muted rounded-lg" />
                      <div className="aspect-square bg-muted rounded-lg" />
                    </div>
                  </div>
                </div>
              )}

              {activeScreen === 'd4-timeslot' && (
                <div className="space-y-4">
                  <h3>Select Pickup Time</h3>
                  <TimeslotGrid 
                    date="Nov 20, 2025"
                    slots={timeSlots}
                    selectedSlotId={selectedSlot}
                    onSelectSlot={setSelectedSlot}
                  />
                  <div className="p-3 bg-info/10 rounded-lg">
                    <p className="text-info">
                      Flexibility allows our drivers to optimize routes and may reduce your price.
                    </p>
                  </div>
                </div>
              )}

              {activeScreen === 'd5-price' && (
                <div className="space-y-4">
                  <PriceBreakdown
                    items={[
                      { label: 'Pickup & Delivery', amount: '€39.00', description: '2 bags, 30kg' },
                      { label: 'Time slot (14:00)', amount: '€5.00' },
                      { label: 'Flexible window', amount: '-€3.00', description: '±15min flexibility' },
                    ]}
                    subtotal="€41.00"
                    tax={{ label: 'VAT (19%)', amount: '€7.79' }}
                    total="€48.79"
                  />
                  <div>
                    <Label>Promo Code</Label>
                    <div className="flex gap-2">
                      <Input placeholder="Enter code" />
                      <Button variant="outline">Apply</Button>
                    </div>
                  </div>
                  <div>
                    <Label>Invoice Type</Label>
                    <div className="space-y-2">
                      <Card className="p-3 cursor-pointer hover:bg-accent">
                        <div className="flex items-center gap-2">
                          <input type="radio" name="invoice" defaultChecked />
                          <span>Personal</span>
                        </div>
                      </Card>
                      <Card className="p-3 cursor-pointer hover:bg-accent">
                        <div className="flex items-center gap-2">
                          <input type="radio" name="invoice" />
                          <span>Corporate</span>
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              )}

              {activeScreen === 'd6-payment' && (
                <div className="space-y-4">
                  <h3>Payment Method</h3>
                  <div className="space-y-3">
                    <Card className="p-4 cursor-pointer hover:bg-accent">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5" />
                        <span>Credit/Debit Card</span>
                      </div>
                    </Card>
                    <Card className="p-4 cursor-pointer hover:bg-accent">
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-foreground rounded" />
                        <span>Apple Pay</span>
                      </div>
                    </Card>
                    <Card className="p-4 cursor-pointer hover:bg-accent">
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-foreground rounded" />
                        <span>Google Pay</span>
                      </div>
                    </Card>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <Label>Card Number</Label>
                      <Input placeholder="1234 5678 9012 3456" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Label>Expiry</Label>
                        <Input placeholder="MM/YY" />
                      </div>
                      <div>
                        <Label>CVV</Label>
                        <Input placeholder="123" type="password" />
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-info/10 rounded-lg">
                    <p className="text-info">
                      3D Secure verification required. You'll be redirected to your bank.
                    </p>
                  </div>
                </div>
              )}

              {activeScreen === 'd7-review' && (
                <div className="space-y-4">
                  <h3>Review Booking</h3>
                  <Card className="p-4">
                    <h4 className="mb-2">Flight Details</h4>
                    <p>LH1234 • MUC → DFW</p>
                    <p className="text-muted-foreground">Nov 20, 2025 • 18:30</p>
                  </Card>
                  <Card className="p-4">
                    <h4 className="mb-2">Pickup</h4>
                    <p>Maximilian Hotel</p>
                    <p className="text-muted-foreground">123 Main St, Munich 80331</p>
                    <p className="text-muted-foreground">Nov 20, 2025 • 14:00-14:30</p>
                  </Card>
                  <Card className="p-4">
                    <h4 className="mb-2">Baggage</h4>
                    <p>2 bags • 25kg estimated</p>
                  </Card>
                  <Card className="p-4">
                    <h4 className="mb-2">Total</h4>
                    <p className="text-brand-primary">€48.79</p>
                  </Card>
                </div>
              )}

              {activeScreen === 'd8-confirmed' && (
                <div className="flex flex-col items-center justify-center text-center space-y-6 py-8">
                  <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center">
                    <Check className="w-8 h-8 text-success-foreground" />
                  </div>
                  <div>
                    <h2>Booking Confirmed!</h2>
                    <p className="text-muted-foreground">
                      Booking ID: SP-DEP-12345
                    </p>
                  </div>
                  <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">QR Code</p>
                  </div>
                  <Card className="p-4 w-full">
                    <h4 className="mb-2">Next Steps</h4>
                    <ul className="text-left space-y-2 text-muted-foreground">
                      <li>• Driver assigned 2 hours before pickup</li>
                      <li>• You'll receive a notification</li>
                      <li>• Track your bags in real-time</li>
                    </ul>
                  </Card>
                  <div className="space-y-2 w-full">
                    <Button className="w-full bg-brand-primary hover:bg-brand-primary/90">
                      Track Booking
                    </Button>
                    <Button variant="outline" className="w-full">
                      View Receipt
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {!activeScreen.startsWith('d8') && (
              <div className="p-4 border-t flex gap-2">
                <Button variant="outline" className="flex-1">Back</Button>
                <Button className="flex-1 bg-brand-primary hover:bg-brand-primary/90">
                  Continue
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Dark Mode */}
        <div className="dark">
          <h3 className="mb-4">Dark Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <h2>Book Departure</h2>
              <p className="text-muted-foreground">Home/Hotel → Airport</p>
            </div>

            <div className="flex-1 p-4">
              {activeScreen === 'd4-timeslot' && (
                <div className="space-y-4">
                  <h3>Select Pickup Time</h3>
                  <TimeslotGrid 
                    date="Nov 20, 2025"
                    slots={timeSlots}
                    selectedSlotId={selectedSlot}
                    onSelectSlot={setSelectedSlot}
                  />
                </div>
              )}

              {activeScreen === 'd8-confirmed' && (
                <div className="flex flex-col items-center justify-center text-center space-y-6 py-8">
                  <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center">
                    <Check className="w-8 h-8 text-success-foreground" />
                  </div>
                  <div>
                    <h2>Booking Confirmed!</h2>
                    <p className="text-muted-foreground">
                      Booking ID: SP-DEP-12345
                    </p>
                  </div>
                  <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
                    <p className="text-muted-foreground">QR Code</p>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* States */}
        <div>
          <h3 className="mb-4">States & Features</h3>
          <div className="space-y-4">
            <Card className="p-4">
              <h4 className="mb-2">Flow Steps</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ D1: BCBP Scanner + Manual entry</li>
                <li>✓ D1: SITA degraded fallback</li>
                <li>✓ D2: Address with map picker</li>
                <li>✓ D3: Bag count + weight + photos</li>
                <li>✓ D4: Timeslot grid with flex</li>
                <li>✓ D5: Price breakdown + promo</li>
                <li>✓ D6: Payment + 3DS notice</li>
                <li>✓ D7: Review all details</li>
                <li>✓ D8: Confirmation + QR code</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">Tag Status</h4>
              <div className="space-y-2">
                <StatusChip type="tag" status="TAGGED_AT_PICKUP" />
                <StatusChip type="tag" status="TAGGED_AT_HOTEL" />
                <StatusChip type="tag" status="PRINT_AT_AIRPORT" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
