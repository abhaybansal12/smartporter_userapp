import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { StatusChip } from '../smartporters/status-chip';
import { Timeline, TimelineItem } from '../smartporters/timeline';
import { MessageSquare, FileText, Camera, CheckCircle, AlertCircle, Clock } from 'lucide-react';

interface SupportClaimsScreensProps {
  language: 'en' | 'de';
}

const claimTimeline: TimelineItem[] = [
  { id: '1', timestamp: 'Nov 20, 14:00', title: 'Claim Submitted', status: 'completed' },
  { id: '2', timestamp: 'Nov 20, 15:30', title: 'Under Review', status: 'current' },
  { id: '3', timestamp: 'Pending', title: 'Decision', status: 'pending' },
  { id: '4', timestamp: 'Pending', title: 'Payment', status: 'pending' },
];

export function SupportClaimsScreens({ language }: SupportClaimsScreensProps) {
  const [activeScreen, setActiveScreen] = useState('support-home');

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap mb-6">
        {['support-home', 'claim-type', 'claim-details', 'claim-payout', 'claim-review', 'claim-submitted', 'claim-detail'].map((screen) => (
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
              <h2>Support & Claims</h2>
            </div>

            <div className="flex-1 p-4 overflow-auto">
              {activeScreen === 'support-home' && (
                <div className="space-y-4">
                  <h3>How can we help?</h3>
                  
                  <div className="grid gap-3">
                    <Card className="p-4 cursor-pointer hover:bg-accent">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-danger mt-1" />
                        <div>
                          <h4>File a Claim</h4>
                          <p className="text-muted-foreground">
                            Report damage, delay, or lost items
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-4 cursor-pointer hover:bg-accent">
                      <div className="flex items-start gap-3">
                        <MessageSquare className="w-5 h-5 text-brand-primary mt-1" />
                        <div>
                          <h4>Chat with Support</h4>
                          <p className="text-muted-foreground">
                            Get help from our team
                          </p>
                        </div>
                      </div>
                    </Card>

                    <Card className="p-4 cursor-pointer hover:bg-accent">
                      <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-info mt-1" />
                        <div>
                          <h4>View Claims</h4>
                          <p className="text-muted-foreground">
                            Check status of existing claims
                          </p>
                        </div>
                      </div>
                    </Card>
                  </div>

                  <div>
                    <h4 className="mb-3">Active Claims</h4>
                    <Card className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4>Delay Compensation</h4>
                          <p className="text-muted-foreground">SP-DEP-12345</p>
                        </div>
                        <StatusChip type="claim" status="REVIEW" />
                      </div>
                      <Button variant="outline" className="w-full mt-3">
                        View Details
                      </Button>
                    </Card>
                  </div>
                </div>
              )}

              {activeScreen === 'claim-type' && (
                <div className="space-y-4">
                  <h3>Select Claim Type</h3>
                  <div>
                    <Label>Choose Booking</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select booking" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">SP-DEP-12345 - LH1234</SelectItem>
                        <SelectItem value="2">SP-ARR-67890 - AA4567</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Claim Type</Label>
                    <div className="space-y-2">
                      <Card className="p-3 cursor-pointer hover:bg-accent">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="claimType" />
                          <div>
                            <div>Delay</div>
                            <div className="text-muted-foreground">Bags arrived late</div>
                          </div>
                        </label>
                      </Card>
                      <Card className="p-3 cursor-pointer hover:bg-accent">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="claimType" />
                          <div>
                            <div>Damage</div>
                            <div className="text-muted-foreground">Items were damaged</div>
                          </div>
                        </label>
                      </Card>
                      <Card className="p-3 cursor-pointer hover:bg-accent">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="claimType" />
                          <div>
                            <div>Lost Item</div>
                            <div className="text-muted-foreground">Item missing from bag</div>
                          </div>
                        </label>
                      </Card>
                      <Card className="p-3 cursor-pointer hover:bg-accent">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="claimType" />
                          <div>
                            <div>Service Issue</div>
                            <div className="text-muted-foreground">Problem with service</div>
                          </div>
                        </label>
                      </Card>
                    </div>
                  </div>
                </div>
              )}

              {activeScreen === 'claim-details' && (
                <div className="space-y-4">
                  <h3>Claim Details</h3>
                  <div>
                    <Label>Description</Label>
                    <Textarea 
                      placeholder="Please describe what happened..."
                      rows={5}
                    />
                  </div>
                  <div>
                    <Label>When did this occur?</Label>
                    <Input type="datetime-local" />
                  </div>
                  <div>
                    <Label>Photos/Videos (up to 5, max 25MB each)</Label>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="aspect-square bg-muted rounded-lg flex items-center justify-center cursor-pointer hover:bg-muted/80">
                        <Camera className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div className="aspect-square bg-muted rounded-lg" />
                      <div className="aspect-square bg-muted rounded-lg" />
                    </div>
                  </div>
                  <div>
                    <Label>Item Value (if applicable)</Label>
                    <div className="flex gap-2">
                      <Input type="number" placeholder="0.00" />
                      <Select>
                        <SelectTrigger className="w-24">
                          <SelectValue placeholder="EUR" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="eur">EUR</SelectItem>
                          <SelectItem value="usd">USD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {activeScreen === 'claim-payout' && (
                <div className="space-y-4">
                  <h3>Payout Method</h3>
                  <div>
                    <Label>Preferred Method</Label>
                    <div className="space-y-2">
                      <Card className="p-3 cursor-pointer hover:bg-accent">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="payout" defaultChecked />
                          <span>Bank Transfer (IBAN)</span>
                        </label>
                      </Card>
                      <Card className="p-3 cursor-pointer hover:bg-accent">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="radio" name="payout" />
                          <span>Original Payment Method</span>
                        </label>
                      </Card>
                    </div>
                  </div>
                  <div>
                    <Label>IBAN</Label>
                    <Input placeholder="DE89 3704 0044 0532 0130 00" />
                  </div>
                  <div>
                    <Label>Account Holder Name</Label>
                    <Input placeholder="John Doe" />
                  </div>
                </div>
              )}

              {activeScreen === 'claim-review' && (
                <div className="space-y-4">
                  <h3>Review Claim</h3>
                  <Card className="p-4">
                    <h4 className="mb-2">Booking</h4>
                    <p>SP-DEP-12345</p>
                  </Card>
                  <Card className="p-4">
                    <h4 className="mb-2">Type</h4>
                    <p>Delay Compensation</p>
                  </Card>
                  <Card className="p-4">
                    <h4 className="mb-2">Description</h4>
                    <p className="text-muted-foreground">
                      Bags arrived 3 hours late causing me to miss my meeting...
                    </p>
                  </Card>
                  <Card className="p-4">
                    <h4 className="mb-2">Attachments</h4>
                    <div className="flex gap-2">
                      <div className="w-16 h-16 bg-muted rounded" />
                      <div className="w-16 h-16 bg-muted rounded" />
                    </div>
                  </Card>
                  <Card className="p-4">
                    <h4 className="mb-2">Payout</h4>
                    <p>Bank Transfer - DE89...0130 00</p>
                  </Card>
                </div>
              )}

              {activeScreen === 'claim-submitted' && (
                <div className="flex flex-col items-center justify-center text-center space-y-6 py-8">
                  <div className="w-16 h-16 rounded-full bg-success flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-success-foreground" />
                  </div>
                  <div>
                    <h2>Claim Submitted</h2>
                    <p className="text-muted-foreground">
                      Claim ID: CLM-12345
                    </p>
                  </div>
                  <Card className="p-4 w-full">
                    <h4 className="mb-2">What's Next?</h4>
                    <ul className="text-left space-y-2 text-muted-foreground">
                      <li>• We'll review your claim within 24 hours</li>
                      <li>• You'll receive email updates</li>
                      <li>• Track status in the app</li>
                    </ul>
                  </Card>
                  <Button className="w-full bg-brand-primary hover:bg-brand-primary/90">
                    Track Claim
                  </Button>
                </div>
              )}

              {activeScreen === 'claim-detail' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3>Claim Details</h3>
                      <p className="text-muted-foreground">CLM-12345</p>
                    </div>
                    <StatusChip type="claim" status="REVIEW" />
                  </div>

                  <Card className="p-4">
                    <h4 className="mb-2">Status Timeline</h4>
                    <Timeline items={claimTimeline} />
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-2">Claim Information</h4>
                    <div className="space-y-2 text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Type:</span>
                        <span>Delay</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Booking:</span>
                        <span>SP-DEP-12345</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Submitted:</span>
                        <span>Nov 20, 2025 14:00</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-2">Expected Resolution</h4>
                    <div className="flex items-center gap-2 text-warning">
                      <Clock className="w-4 h-4" />
                      <span>Within 48 hours</span>
                    </div>
                  </Card>
                </div>
              )}
            </div>

            {!['claim-submitted', 'support-home', 'claim-detail'].includes(activeScreen) && (
              <div className="p-4 border-t flex gap-2">
                <Button variant="outline" className="flex-1">Back</Button>
                <Button className="flex-1 bg-brand-primary hover:bg-brand-primary/90">
                  Continue
                </Button>
              </div>
            )}
          </Card>
        </div>

        <div className="dark">
          <h3 className="mb-4">Dark Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <h2>Support & Claims</h2>
            </div>
            <div className="flex-1 p-4">
              {activeScreen === 'claim-detail' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3>Claim Details</h3>
                      <p className="text-muted-foreground">CLM-12345</p>
                    </div>
                    <StatusChip type="claim" status="REVIEW" />
                  </div>
                  <Card className="p-4">
                    <Timeline items={claimTimeline} />
                  </Card>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div>
          <h3 className="mb-4">Features</h3>
          <div className="space-y-4">
            <Card className="p-4">
              <h4 className="mb-2">Claim Flow</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Support home with options</li>
                <li>✓ Choose booking</li>
                <li>✓ Select claim type</li>
                <li>✓ Add details & media</li>
                <li>✓ Payout method (IBAN)</li>
                <li>✓ Review before submit</li>
                <li>✓ Submission confirmation</li>
                <li>✓ Status timeline</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">Claim Statuses</h4>
              <div className="space-y-2">
                <StatusChip type="claim" status="NEW" />
                <StatusChip type="claim" status="REVIEW" />
                <StatusChip type="claim" status="APPROVED" />
                <StatusChip type="claim" status="REJECTED" />
                <StatusChip type="claim" status="PAID" />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
