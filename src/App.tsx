import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Button } from './components/ui/button';
import { Moon, Sun, Globe } from 'lucide-react';

// Import screen sections
import { OnboardingScreens } from './components/screens/onboarding-screens';
import { HomeScreens } from './components/screens/home-screens';
import { BookDepartureScreens } from './components/screens/book-departure-screens';
import { BookArrivalScreens } from './components/screens/book-arrival-screens';
import { TrackingScreens } from './components/screens/tracking-screens';
import { SupportClaimsScreens } from './components/screens/support-claims-screens';
import { HistoryDocsScreens } from './components/screens/history-docs-screens';
import { ProfileScreens } from './components/screens/profile-screens';
import { WhiteLabelScreens } from './components/screens/white-label-screens';
import { SystemEdgeScreens } from './components/screens/system-edge-screens';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<'en' | 'de'>('en');

  React.useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <div className="sticky top-0 z-50 border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1>Smartporters Design System</h1>
              <p className="text-muted-foreground">
                Complete screen set for passenger app (M2)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setLanguage(language === 'en' ? 'de' : 'en')}
              >
                <Globe className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="onboarding" className="w-full">
          <TabsList className="grid w-full grid-cols-5 lg:grid-cols-10 mb-8">
            <TabsTrigger value="onboarding">Onboarding</TabsTrigger>
            <TabsTrigger value="home">Home</TabsTrigger>
            <TabsTrigger value="book-dep">Book Dep</TabsTrigger>
            <TabsTrigger value="book-arr">Book Arr</TabsTrigger>
            <TabsTrigger value="tracking">Tracking</TabsTrigger>
            <TabsTrigger value="support">Support</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="white-label">White Label</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
          </TabsList>

          <TabsContent value="onboarding">
            <OnboardingScreens language={language} />
          </TabsContent>

          <TabsContent value="home">
            <HomeScreens language={language} />
          </TabsContent>

          <TabsContent value="book-dep">
            <BookDepartureScreens language={language} />
          </TabsContent>

          <TabsContent value="book-arr">
            <BookArrivalScreens language={language} />
          </TabsContent>

          <TabsContent value="tracking">
            <TrackingScreens language={language} />
          </TabsContent>

          <TabsContent value="support">
            <SupportClaimsScreens language={language} />
          </TabsContent>

          <TabsContent value="history">
            <HistoryDocsScreens language={language} />
          </TabsContent>

          <TabsContent value="profile">
            <ProfileScreens language={language} />
          </TabsContent>

          <TabsContent value="white-label">
            <WhiteLabelScreens language={language} />
          </TabsContent>

          <TabsContent value="system">
            <SystemEdgeScreens language={language} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
