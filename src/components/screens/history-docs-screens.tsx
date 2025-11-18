import React, { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { StatusChip } from '../smartporters/status-chip';
import { FileText, Download, Calendar, MapPin, Plane } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface HistoryDocsScreensProps {
  language: 'en' | 'de';
}

export function HistoryDocsScreens({ language }: HistoryDocsScreensProps) {
  const [activeScreen, setActiveScreen] = useState('bookings');

  const bookings = [
    { id: 'SP-DEP-12345', type: 'Departure', flight: 'LH1234', date: 'Nov 20, 2025', status: 'COMPLETED', ttd: 'NORMAL' as const },
    { id: 'SP-ARR-67890', type: 'Arrival', flight: 'AA4567', date: 'Nov 15, 2025', status: 'COMPLETED', ttd: 'NORMAL' as const },
    { id: 'SP-DEP-11111', type: 'Departure', flight: 'UA9876', date: 'Oct 30, 2025', status: 'CANCELLED', ttd: 'NORMAL' as const },
  ];

  return (
    <div className="space-y-6">
      <div className="flex gap-2 flex-wrap mb-6">
        {['bookings', 'receipt', 'invoice', 'vault'].map((screen) => (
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
        <div>
          <h3 className="mb-4">Light Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <h2>History & Documents</h2>
            </div>

            <div className="flex-1 p-4 overflow-auto">
              {activeScreen === 'bookings' && (
                <div className="space-y-4">
                  <Tabs defaultValue="all">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
                      <TabsTrigger value="past">Past</TabsTrigger>
                    </TabsList>

                    <TabsContent value="all" className="space-y-3">
                      {bookings.map((booking) => (
                        <Card key={booking.id} className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h4>{booking.id}</h4>
                              <p className="text-muted-foreground">{booking.type}</p>
                            </div>
                            <span className={booking.status === 'COMPLETED' ? 'text-success' : 'text-muted-foreground'}>
                              {booking.status}
                            </span>
                          </div>
                          <div className="space-y-2 text-muted-foreground mb-3">
                            <div className="flex items-center gap-2">
                              <Plane className="w-4 h-4" />
                              <span>{booking.flight}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>{booking.date}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1">
                              View Details
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1">
                              <FileText className="w-3 h-3 mr-1" />
                              Receipt
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </TabsContent>
                  </Tabs>
                </div>
              )}

              {activeScreen === 'receipt' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3>Receipt</h3>
                    <Button variant="outline" size="sm">
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                  </div>

                  <Card className="p-6 bg-muted">
                    <div className="text-center mb-6">
                      <h2>Smartporters</h2>
                      <p className="text-muted-foreground">Receipt</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <p className="text-muted-foreground">Booking ID</p>
                        <p>SP-DEP-12345</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Date</p>
                        <p>November 20, 2025</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Service</p>
                        <p>Departure • LH1234</p>
                      </div>

                      <div className="border-t border-b py-4 space-y-2">
                        <div className="flex justify-between">
                          <span>Pickup & Delivery</span>
                          <span>€39.00</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>Time slot</span>
                          <span>€5.00</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>Flexibility discount</span>
                          <span>-€3.00</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>VAT (19%)</span>
                          <span>€7.79</span>
                        </div>
                      </div>

                      <div className="flex justify-between">
                        <span>Total Paid</span>
                        <span className="text-brand-primary">€48.79</span>
                      </div>

                      <div>
                        <p className="text-muted-foreground">Payment Method</p>
                        <p>•••• 1234</p>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeScreen === 'invoice' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3>Invoice</h3>
                    <Button variant="outline" size="sm">
                      <Download className="w-3 h-3 mr-1" />
                      Download PDF
                    </Button>
                  </div>

                  <Card className="p-6 bg-muted">
                    <div className="mb-6">
                      <h2>INVOICE</h2>
                      <p className="text-muted-foreground">INV-2025-12345</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <p>From:</p>
                        <p>Smartporters GmbH</p>
                        <p className="text-muted-foreground">Munich, Germany</p>
                        <p className="text-muted-foreground">VAT: DE123456789</p>
                      </div>
                      <div>
                        <p>To:</p>
                        <p>John Doe</p>
                        <p className="text-muted-foreground">123 Main St</p>
                        <p className="text-muted-foreground">Munich 80331</p>
                      </div>
                    </div>

                    <div className="border-t pt-4 space-y-2">
                      <div className="flex justify-between">
                        <span>Service Total</span>
                        <span>€41.00</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>VAT (19%)</span>
                        <span>€7.79</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span>Total</span>
                        <span className="text-brand-primary">€48.79</span>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {activeScreen === 'vault' && (
                <div className="space-y-4">
                  <h3>Document Vault</h3>
                  <p className="text-muted-foreground">
                    Secure storage for your travel documents
                  </p>

                  <div className="space-y-3">
                    <Card className="p-4">
                      <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-brand-primary mt-1" />
                        <div className="flex-1">
                          <h4>Booking SP-DEP-12345</h4>
                          <p className="text-muted-foreground">Receipt, Invoice, QR Code</p>
                          <p className="text-muted-foreground">Nov 20, 2025</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </div>
                    </Card>

                    <Card className="p-4">
                      <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-brand-primary mt-1" />
                        <div className="flex-1">
                          <h4>Booking SP-ARR-67890</h4>
                          <p className="text-muted-foreground">Receipt, Invoice</p>
                          <p className="text-muted-foreground">Nov 15, 2025</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </div>
                    </Card>

                    <Card className="p-4">
                      <div className="flex items-start gap-3">
                        <FileText className="w-5 h-5 text-brand-primary mt-1" />
                        <div className="flex-1">
                          <h4>Claim CLM-12345</h4>
                          <p className="text-muted-foreground">Claim documents, Photos</p>
                          <p className="text-muted-foreground">Nov 20, 2025</p>
                        </div>
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </div>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        <div className="dark">
          <h3 className="mb-4">Dark Mode</h3>
          <Card className="max-w-md mx-auto min-h-[600px] flex flex-col">
            <div className="p-4 border-b">
              <h2>History & Documents</h2>
            </div>
            <div className="flex-1 p-4">
              {activeScreen === 'receipt' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3>Receipt</h3>
                    <Button variant="outline" size="sm">
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                  </div>
                  <Card className="p-6 bg-muted">
                    <div className="text-center mb-6">
                      <h2>Smartporters</h2>
                      <p className="text-muted-foreground">Receipt</p>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <p className="text-muted-foreground">Booking ID</p>
                        <p>SP-DEP-12345</p>
                      </div>
                      <div className="border-t pt-4">
                        <div className="flex justify-between">
                          <span>Total Paid</span>
                          <span className="text-brand-primary">€48.79</span>
                        </div>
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
              <h4 className="mb-2">History Screens</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>✓ Bookings list with filters</li>
                <li>✓ Booking details view</li>
                <li>✓ Receipt viewer</li>
                <li>✓ Invoice viewer</li>
                <li>✓ PDF download</li>
                <li>✓ Document vault</li>
                <li>✓ Search & filter</li>
              </ul>
            </Card>

            <Card className="p-4">
              <h4 className="mb-2">i18n Keys</h4>
              <ul className="space-y-1">
                <li className="font-mono">history.bookings.title</li>
                <li className="font-mono">history.receipt.download</li>
                <li className="font-mono">history.invoice.view</li>
                <li className="font-mono">history.vault.title</li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
