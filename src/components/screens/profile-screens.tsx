import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { User, MapPin, CreditCard, FileText, Settings, Shield, ChevronRight, Plus, Trash2 } from 'lucide-react';

interface ProfileScreensProps {
  language: 'en' | 'de';
}

export function ProfileScreens({ language }: ProfileScreensProps) {
  const [activeScreen, setActiveScreen] = useState('profile-home');

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap mb-6">
        {['profile-home', 'traveler-profiles', 'edit-traveler', 'addresses', 'payment-methods', 'invoice-recipients', 'preferences', 'security', 'privacy'].map((screen) => (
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
              <h2>Profile</h2>
            </div>

            <div className="flex-1 p-4 overflow-auto">
              {activeScreen === 'profile-home' && (
                <div className="space-y-4">
                  <div className="flex items-center gap-4 pb-4 border-b">
                    <div className="w-16 h-16 rounded-full bg-brand-primary flex items-center justify-center">
                      <span className="text-brand-primary-foreground">JD</span>
                    </div>
                    <div>
                      <h3>John Doe</h3>
                      <p className="text-muted-foreground">john@example.com</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Card className="p-3 cursor-pointer hover:bg-accent" onClick={() => setActiveScreen('traveler-profiles')}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <User className="w-5 h-5" />
                          <span>Traveler Profiles</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Card>

                    <Card className="p-3 cursor-pointer hover:bg-accent" onClick={() => setActiveScreen('addresses')}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5" />
                          <span>Saved Addresses</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Card>

                    <Card className="p-3 cursor-pointer hover:bg-accent" onClick={() => setActiveScreen('payment-methods')}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <CreditCard className="w-5 h-5" />
                          <span>Payment Methods</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Card>

                    <Card className="p-3 cursor-pointer hover:bg-accent" onClick={() => setActiveScreen('invoice-recipients')}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5" />
                          <span>Invoice Recipients</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Card>

                    <Card className="p-3 cursor-pointer hover:bg-accent" onClick={() => setActiveScreen('preferences')}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Settings className="w-5 h-5" />
                          <span>Preferences</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Card>

                    <Card className="p-3 cursor-pointer hover:bg-accent" onClick={() => setActiveScreen('security')}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Shield className="w-5 h-5" />
                          <span>Security</span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </Card>
                  </div>

                  <Button variant="ghost" className="w-full text-danger mt-4">
                    Sign Out
                  </Button>
                </div>
              )}

              {activeScreen === 'traveler-profiles' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3>Traveler Profiles</h3>
                    <Button size="sm" onClick={() => setActiveScreen('edit-traveler')}>
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <Card className="p-4 border-brand-primary border-2">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4>John Doe</h4>
                          <p className="text-muted-foreground">Primary</p>
                        </div>
                        <span className="text-success">Default</span>
                      </div>
                      <div className="text-muted-foreground">
                        john@example.com • +49 123 456 7890
                      </div>
                      <Button variant="outline" className="w-full mt-3" onClick={() => setActiveScreen('edit-traveler')}>
                        Edit
                      </Button>
                    </Card>

                    <Card className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4>Jane Doe</h4>
                          <p className="text-muted-foreground">Family Member</p>
                        </div>
                      </div>
                      <div className="text-muted-foreground">
                        jane@example.com
                      </div>
                      <Button variant="outline" className="w-full mt-3">
                        Edit
                      </Button>
                    </Card>
                  </div>
                </div>
              )}

              {activeScreen === 'edit-traveler' && (
                <div className="space-y-4">
                  <h3>Edit Traveler Profile</h3>
                  <div>
                    <Label>First Name</Label>
                    <Input defaultValue="John" />
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <Input defaultValue="Doe" />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input type="email" defaultValue="john@example.com" />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input type="tel" defaultValue="+49 123 456 7890" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Set as Default</Label>
                    <Switch defaultChecked />
                  </div>
                </div>
              )}

              {activeScreen === 'addresses' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3>Saved Addresses</h3>
                    <Button size="sm">
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <Card className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4>Home</h4>
                          <p className="text-muted-foreground">123 Main Street</p>
                          <p className="text-muted-foreground">Munich 80331, Germany</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                      <Button variant="outline" className="w-full mt-3">
                        Edit
                      </Button>
                    </Card>

                    <Card className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4>Office</h4>
                          <p className="text-muted-foreground">456 Business Park</p>
                          <p className="text-muted-foreground">Munich 80333, Germany</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                      <Button variant="outline" className="w-full mt-3">
                        Edit
                      </Button>
                    </Card>
                  </div>
                </div>
              )}

              {activeScreen === 'payment-methods' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3>Payment Methods</h3>
                    <Button size="sm">
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <Card className="p-4 border-brand-primary border-2">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4" />
                            <h4>Visa •••• 1234</h4>
                          </div>
                          <p className="text-muted-foreground">Expires 12/26</p>
                        </div>
                        <span className="text-success">Default</span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button variant="outline" className="flex-1">Edit</Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </Card>

                    <Card className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-4 h-4" />
                            <h4>Mastercard •••• 5678</h4>
                          </div>
                          <p className="text-muted-foreground">Expires 08/27</p>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button variant="outline" className="flex-1">Edit</Button>
                        <Button variant="ghost" size="icon">
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </Card>
                  </div>
                </div>
              )}

              {activeScreen === 'invoice-recipients' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3>Invoice Recipients</h3>
                    <Button size="sm">
                      <Plus className="w-3 h-3 mr-1" />
                      Add
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <Card className="p-4">
                      <h4>Personal</h4>
                      <div className="text-muted-foreground mt-2">
                        <p>John Doe</p>
                        <p>123 Main Street</p>
                        <p>Munich 80331</p>
                      </div>
                      <Button variant="outline" className="w-full mt-3">
                        Edit
                      </Button>
                    </Card>

                    <Card className="p-4">
                      <h4>Company</h4>
                      <div className="text-muted-foreground mt-2">
                        <p>Acme Corp</p>
                        <p>VAT: DE123456789</p>
                        <p>456 Business Park</p>
                        <p>Munich 80333</p>
                      </div>
                      <Button variant="outline" className="w-full mt-3">
                        Edit
                      </Button>
                    </Card>
                  </div>
                </div>
              )}

              {activeScreen === 'preferences' && (
                <div className="space-y-4">
                  <h3>Preferences</h3>

                  <Card className="p-4">
                    <h4 className="mb-4">Notifications</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Push Notifications</Label>
                          <p className="text-muted-foreground">Booking updates</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Email Notifications</Label>
                          <p className="text-muted-foreground">Receipts and updates</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>SMS Notifications</Label>
                          <p className="text-muted-foreground">Critical updates only</p>
                        </div>
                        <Switch />
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-4">App Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Dark Mode</Label>
                        <Switch />
                      </div>
                      <div>
                        <Label>Language</Label>
                        <div className="flex gap-2 mt-2">
                          <Button variant="outline" size="sm">English</Button>
                          <Button variant="ghost" size="sm">Deutsch</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeScreen === 'security' && (
                <div className="space-y-4">
                  <h3>Security</h3>

                  <Card className="p-4">
                    <h4 className="mb-3">Login & Authentication</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        Change Password
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        Manage Phone Number
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        Two-Factor Authentication
                      </Button>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Active Sessions</h4>
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <p>iPhone 14 Pro</p>
                          <p className="text-muted-foreground">Munich, Germany</p>
                          <p className="text-muted-foreground">Last active: Now</p>
                        </div>
                        <span className="text-success">Current</span>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeScreen === 'privacy' && (
                <div className="space-y-4">
                  <h3>Privacy</h3>

                  <Card className="p-4">
                    <h4 className="mb-3">Data & Privacy</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        Download My Data
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        Privacy Policy
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        Terms of Service
                      </Button>
                    </div>
                  </Card>

                  <Card className="p-4">
                    <h4 className="mb-3">Account Actions</h4>
                    <Button variant="outline" className="w-full justify-start text-danger">
                      Delete Account
                    </Button>
                  </Card>
                </div>
              )}
            </div>

            {['edit-traveler'].includes(activeScreen) && (
              <div className="p-4 border-t flex gap-2">
                <Button variant="outline" className="flex-1" onClick={() => setActiveScreen('traveler-profiles')}>
                  Cancel
                </Button>
                <Button className="flex-1 bg-brand-primary hover:bg-brand-primary/90">
                  Save
                </Button>
              </div>
            )}
          </Card>
        </div>

        <div className="dark">
          <h3 className="mb-4">Dark Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <h2>Profile</h2>
            </div>
            <div className="flex-1 p-4">
              {activeScreen === 'preferences' && (
                <div className="space-y-4">
                  <h3>Preferences</h3>
                  <Card className="p-4">
                    <h4 className="mb-4">App Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Dark Mode</Label>
                        <Switch defaultChecked />
                      </div>
                    </div>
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
              <h4 className="mb-2">Profile Sections</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Profile home</li>
                <li>✓ Traveler profiles (list/edit)</li>
                <li>✓ Saved addresses</li>
                <li>✓ Payment methods</li>
                <li>✓ Invoice recipients</li>
                <li>✓ Preferences & settings</li>
                <li>✓ Security & auth</li>
                <li>✓ Privacy & data</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
