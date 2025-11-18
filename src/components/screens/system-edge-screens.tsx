import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { SystemBanner } from '../smartporters/system-banner';
import { StatusChip } from '../smartporters/status-chip';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertCircle, WifiOff, RefreshCw, CheckCircle, Scale, Plane, CreditCard } from 'lucide-react';
import { Progress } from '../ui/progress';

interface SystemEdgeScreensProps {
  language: 'en' | 'de';
}

export function SystemEdgeScreens({ language }: SystemEdgeScreensProps) {
  const [activeScreen, setActiveScreen] = useState('sita-dialog');

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap mb-6">
        {['sita-dialog', 'maps-fallback', 'notifs-queued', 'offline-sync', 'payment-retry', 'slot-race', 'weight-mismatch', 'flight-change', 'immediate-payout'].map((screen) => (
          <Button
            key={screen}
            variant={activeScreen === screen ? 'default' : 'outline'}
            onClick={() => setActiveScreen(screen)}
            size="sm"
          >
            {screen.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </Button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div>
          <h3 className="mb-4">Light Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <h2>System & Edge Cases</h2>
            </div>

            <div className="flex-1 p-4 overflow-auto">
              {activeScreen === 'sita-dialog' && (
                <div className="space-y-4">
                  <SystemBanner 
                    type="sita-down"
                    title="Flight Data Service Unavailable"
                    message="Our flight verification partner (SITA) is experiencing technical difficulties. You can still proceed with manual flight entry."
                  />

                  <Card className="p-4">
                    <h4 className="mb-3">Alternative Options</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        Enter Flight Details Manually
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Retry Connection
                      </Button>
                    </div>
                  </Card>

                  <Card className="p-4 bg-warning/10">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-warning mt-0.5" />
                      <div>
                        <h4 className="text-warning mb-1">Important</h4>
                        <p className="text-muted-foreground">
                          Your baggage tags will be marked as:
                        </p>
                        <StatusChip type="tag" status="PRINT_AT_AIRPORT" className="mt-2" />
                      </div>
                    </div>
                  </Card>

                  <div>
                    <h4 className="mb-3">Manual Flight Entry</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Flight Number</Label>
                        <Input placeholder="LH1234" />
                      </div>
                      <div>
                        <Label>Departure Date</Label>
                        <Input type="date" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeScreen === 'maps-fallback' && (
                <div className="space-y-4">
                  <SystemBanner 
                    type="maps-fallback"
                    message="Interactive maps are currently unavailable. Using static location display."
                  />

                  <Card className="p-4">
                    <h4 className="mb-3">Driver Location</h4>
                    <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-3">
                      <div className="text-center">
                        <div className="w-12 h-12 rounded-full bg-brand-primary mx-auto mb-2 flex items-center justify-center">
                          <span className="text-brand-primary-foreground">📍</span>
                        </div>
                        <p className="text-muted-foreground">Last known location</p>
                        <p>Logistics Hub, Munich</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Last updated:</span>
                        <span>5 minutes ago</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Status:</span>
                        <span className="text-brand-primary">En route</span>
                      </div>
                      <div className="flex justify-between">
                        <span>ETA:</span>
                        <span>15 minutes</span>
                      </div>
                    </div>
                  </Card>

                  <Button variant="outline" className="w-full">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Retry Map Load
                  </Button>
                </div>
              )}

              {activeScreen === 'notifs-queued' && (
                <div className="space-y-4">
                  <SystemBanner 
                    type="notifications-queued"
                    message="Push notifications are queued. They'll be sent when connection improves."
                  />

                  <Card className="p-4">
                    <h4 className="mb-3">Queued Notifications (3)</h4>
                    <div className="space-y-3">
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-warning mt-2" />
                          <div className="flex-1">
                            <p>Driver assigned</p>
                            <p className="text-muted-foreground">Pending delivery</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-warning mt-2" />
                          <div className="flex-1">
                            <p>Driver en route</p>
                            <p className="text-muted-foreground">Pending delivery</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-warning mt-2" />
                          <div className="flex-1">
                            <p>Bags picked up</p>
                            <p className="text-muted-foreground">Pending delivery</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Alert>
                    <CheckCircle className="h-4 w-4 text-success" />
                    <AlertTitle className="text-success">Auto-retry Enabled</AlertTitle>
                    <AlertDescription>
                      We'll automatically send these when your connection is restored.
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {activeScreen === 'offline-sync' && (
                <div className="space-y-4">
                  <SystemBanner type="offline" />

                  <Card className="p-4">
                    <h4 className="mb-3">Offline Mode</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Cached bookings:</span>
                        <span className="text-success">3 available</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Pending changes:</span>
                        <span className="text-warning">2 to sync</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Last synced:</span>
                        <span className="text-muted-foreground">10 min ago</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Pending Changes</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="flex items-center justify-between">
                          <span>Booking view</span>
                          <WifiOff className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <p className="text-muted-foreground">SP-DEP-12345</p>
                      </div>
                      <div className="p-3 bg-muted rounded-lg">
                        <div className="flex items-center justify-between">
                          <span>Tracking update</span>
                          <WifiOff className="w-4 h-4 text-muted-foreground" />
                        </div>
                        <p className="text-muted-foreground">Requested at 14:30</p>
                      </div>
                    </div>
                  </Card>

                  <Button className="w-full bg-brand-primary hover:bg-brand-primary/90">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Retry Connection
                  </Button>

                  <Alert className="border-info bg-info/10">
                    <AlertCircle className="h-4 w-4 text-info" />
                    <AlertTitle className="text-info">Auto-sync Active</AlertTitle>
                    <AlertDescription className="text-info">
                      Changes will sync automatically when connection is restored.
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {activeScreen === 'payment-retry' && (
                <div className="space-y-4">
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Payment Failed</AlertTitle>
                    <AlertDescription>
                      Your payment could not be processed. Please try again.
                    </AlertDescription>
                  </Alert>

                  <Card className="p-4">
                    <h4 className="mb-3">Error Details</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Amount:</span>
                        <span>€48.79</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Card:</span>
                        <span>•••• 1234</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Error:</span>
                        <span className="text-danger">Insufficient funds</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Options</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <CreditCard className="w-4 h-4 mr-2" />
                        Try Different Card
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Retry Payment
                      </Button>
                    </div>
                  </Card>

                  <Alert className="border-warning bg-warning/10">
                    <AlertCircle className="h-4 w-4 text-warning" />
                    <AlertTitle className="text-warning">Booking Reserved</AlertTitle>
                    <AlertDescription className="text-warning">
                      Your booking is held for 15 minutes. Complete payment to confirm.
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {activeScreen === 'slot-race' && (
                <div className="space-y-4">
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Time Slot Unavailable</AlertTitle>
                    <AlertDescription>
                      Sorry, this time slot was just booked by another customer.
                    </AlertDescription>
                  </Alert>

                  <Card className="p-4">
                    <h4 className="mb-3">Originally Selected</h4>
                    <div className="p-3 bg-destructive/10 rounded-lg text-center line-through">
                      <p>14:00 - 14:30</p>
                      <p className="text-muted-foreground">No longer available</p>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Alternative Time Slots</h4>
                    <div className="space-y-2">
                      <div className="p-3 bg-success/10 border-2 border-success rounded-lg cursor-pointer">
                        <div className="flex justify-between items-center">
                          <div>
                            <p>14:30 - 15:00</p>
                            <p className="text-muted-foreground">30min window</p>
                          </div>
                          <span className="text-success">€49</span>
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg cursor-pointer hover:bg-accent">
                        <div className="flex justify-between items-center">
                          <div>
                            <p>15:00 - 16:00</p>
                            <p className="text-muted-foreground">60min window</p>
                          </div>
                          <span className="text-success">€45</span>
                        </div>
                      </div>
                      <div className="p-3 border rounded-lg cursor-pointer hover:bg-accent">
                        <div className="flex justify-between items-center">
                          <div>
                            <p>16:00 - 17:00</p>
                            <p className="text-muted-foreground">60min window</p>
                          </div>
                          <span className="text-success">€45</span>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Button className="w-full bg-brand-primary hover:bg-brand-primary/90">
                    Select Alternative Slot
                  </Button>
                </div>
              )}

              {activeScreen === 'weight-mismatch' && (
                <div className="space-y-4">
                  <Alert className="border-warning bg-warning/10">
                    <Scale className="h-4 w-4 text-warning" />
                    <AlertTitle className="text-warning">Weight Difference Detected</AlertTitle>
                    <AlertDescription className="text-warning">
                      Actual weight exceeds your estimate
                    </AlertDescription>
                  </Alert>

                  <Card className="p-4">
                    <h4 className="mb-3">Weight Comparison</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Estimated:</span>
                        <span>25.0 kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Actual (verified):</span>
                        <span className="text-warning">27.5 kg</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span>Difference:</span>
                        <span className="text-warning">+2.5 kg</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Additional Charge</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-muted-foreground">
                        <span>Weight surcharge:</span>
                        <span>€5.00</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>VAT (19%):</span>
                        <span>€0.95</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span>Additional total:</span>
                        <span className="text-brand-primary">€5.95</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4 bg-info/10">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-info mt-0.5" />
                      <p className="text-info">
                        This charge will be added to your original payment method.
                      </p>
                    </div>
                  </Card>

                  <div className="space-y-2">
                    <Button className="w-full bg-brand-primary hover:bg-brand-primary/90">
                      Accept Surcharge
                    </Button>
                    <Button variant="outline" className="w-full">
                      Contact Support
                    </Button>
                  </div>
                </div>
              )}

              {activeScreen === 'flight-change' && (
                <div className="space-y-4">
                  <Alert className="border-warning bg-warning/10">
                    <Plane className="h-4 w-4 text-warning" />
                    <AlertTitle className="text-warning">Flight Change Detected</AlertTitle>
                    <AlertDescription className="text-warning">
                      Your flight departure time has changed
                    </AlertDescription>
                  </Alert>

                  <Card className="p-4">
                    <h4 className="mb-3">Flight Update</h4>
                    <div className="space-y-3">
                      <div>
                        <p className="text-muted-foreground">Original:</p>
                        <p className="line-through">LH1234 • Nov 20, 18:30</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Updated:</p>
                        <p className="text-warning">LH1234 • Nov 20, 20:15</p>
                      </div>
                      <div className="pt-2 border-t">
                        <p className="text-muted-foreground">Delay:</p>
                        <p className="text-warning">+1h 45min</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Impact on Booking</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <p>✓ Pickup time still valid (14:00)</p>
                      <p>✓ More time for airport delivery</p>
                      <p>✓ No changes needed</p>
                    </div>
                  </Card>

                  <Alert className="border-success bg-success/10">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <AlertTitle className="text-success">Booking Still Valid</AlertTitle>
                    <AlertDescription className="text-success">
                      Your baggage delivery is not affected by this flight change.
                    </AlertDescription>
                  </Alert>

                  <Button className="w-full bg-brand-primary hover:bg-brand-primary/90">
                    Acknowledge Change
                  </Button>
                </div>
              )}

              {activeScreen === 'immediate-payout' && (
                <div className="space-y-4">
                  <Alert className="border-warning bg-warning/10">
                    <AlertCircle className="h-4 w-4 text-warning" />
                    <AlertTitle className="text-warning">Pre-Flight Claim Limitation</AlertTitle>
                    <AlertDescription className="text-warning">
                      Immediate payout not available for bookings without completed flight
                    </AlertDescription>
                  </Alert>

                  <Card className="p-4">
                    <h4 className="mb-3">Claim Status</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Claim ID:</span>
                        <span>CLM-12345</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Type:</span>
                        <span>Delay Compensation</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Flight:</span>
                        <span>LH1234 • Nov 20</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Flight Status:</span>
                        <StatusChip type="ttd" status="SOON" />
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4 bg-info/10">
                    <h4 className="mb-2 text-info">Payout Policy</h4>
                    <p className="text-info">
                      Claims can only be paid out after the flight has been completed and verified. This protects against fraudulent claims.
                    </p>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Estimated Payout Timeline</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-success flex items-center justify-center text-success-foreground">
                          ✓
                        </div>
                        <div>
                          <p>Claim Submitted</p>
                          <p className="text-muted-foreground">Nov 20, 14:00</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full border-2 border-warning text-warning flex items-center justify-center">
                          2
                        </div>
                        <div>
                          <p>Flight Completion</p>
                          <p className="text-muted-foreground">Nov 20, ~21:00</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full border-2 border-muted-foreground text-muted-foreground flex items-center justify-center">
                          3
                        </div>
                        <div>
                          <p>Review & Approval</p>
                          <p className="text-muted-foreground">Within 24-48 hours</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full border-2 border-muted-foreground text-muted-foreground flex items-center justify-center">
                          4
                        </div>
                        <div>
                          <p>Payout</p>
                          <p className="text-muted-foreground">2-5 business days</p>
                        </div>
                      </div>
                    </div>
                  </Card>

                  <Button className="w-full bg-brand-primary hover:bg-brand-primary/90">
                    Track Claim Status
                  </Button>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="dark">
          <h3 className="mb-4">Dark Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <h2>System & Edge Cases</h2>
            </div>
            <div className="flex-1 p-4">
              {activeScreen === 'offline-sync' && (
                <div className="space-y-4">
                  <SystemBanner type="offline" />
                  <Card className="p-4">
                    <h4 className="mb-3">Offline Mode</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span>Cached bookings:</span>
                        <span className="text-success">3 available</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Pending changes:</span>
                        <span className="text-warning">2 to sync</span>
                      </div>
                    </div>
                  </Card>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div>
          <h3 className="mb-4">Edge Cases Covered</h3>
          <div className="space-y-4">
            <Card className="p-4">
              <h4 className="mb-2">System Failures</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ SITA flight data down</li>
                <li>✓ Maps API unavailable</li>
                <li>✓ Notifications queued</li>
                <li>✓ Offline mode with sync</li>
                <li>✓ Payment processing errors</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">Booking Issues</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Time slot race condition</li>
                <li>✓ Weight mismatch handling</li>
                <li>✓ Flight schedule changes</li>
                <li>✓ Surcharge consent flow</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">Claim Constraints</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Pre-flight claim limitations</li>
                <li>✓ Immediate payout restrictions</li>
                <li>✓ Verification requirements</li>
                <li>✓ Timeline explanations</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">User Experience</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Clear error messages</li>
                <li>✓ Alternative options</li>
                <li>✓ Auto-retry mechanisms</li>
                <li>✓ Status transparency</li>
                <li>✓ Graceful degradation</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
