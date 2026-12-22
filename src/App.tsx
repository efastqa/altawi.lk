/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import ErrorBoundary from './components/ErrorBoundary';
import { FirebaseProvider } from './firebase';
import { LanguageProvider, useLanguage } from './i18n';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import DestinationsView from './components/DestinationsView';
import PackagesView from './components/PackagesView';
import TicketBookingView from './components/TicketBookingView';
import ServicesView from './components/ServicesView';
import GalleryView from './components/GalleryView';
import ContactView from './components/ContactView';
import AdminView from './components/AdminView';

function AppShell() {
  const { lang } = useLanguage();
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedDestinationId, setSelectedDestinationId] = useState<string | null>(null);
  const [selectedPackageId, setSelectedPackageId] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const handleSelectDestination = (id: string) => {
    setSelectedDestinationId(id);
  };

  const handleSelectPackage = (id: string) => {
    setSelectedPackageId(id);
  };

  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  return (
    <APIProvider apiKey={mapsApiKey} language={lang} region="LK">
      <div className="min-h-screen flex flex-col bg-[#F7F8FA] selection:bg-[#D6AE62] selection:text-[#10243A]">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        {/* Navigation Bar */}
        <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Main Content Area */}
        <main className="flex-1">
          <div key={currentTab} className="animate-page-enter">
            {currentTab === 'home' && (
              <HomeView
                setCurrentTab={setCurrentTab}
                onSelectDestination={handleSelectDestination}
                onSelectPackage={handleSelectPackage}
              />
            )}
            {currentTab === 'about' && <AboutView setCurrentTab={setCurrentTab} />}
            {currentTab === 'destinations' && (
              <DestinationsView
                selectedDestinationId={selectedDestinationId}
                onClearSelectedDestination={() => setSelectedDestinationId(null)}
              />
            )}
            {currentTab === 'packages' && <PackagesView selectedPackageId={selectedPackageId} />}
            {currentTab === 'ticket-booking' && <TicketBookingView setCurrentTab={setCurrentTab} />}
            {currentTab === 'services' && <ServicesView setCurrentTab={setCurrentTab} />}
            {currentTab === 'gallery' && <GalleryView />}
            {currentTab === 'contact' && <ContactView />}
            {currentTab === 'admin' && <AdminView />}
          </div>
        </main>

        {/* Floating WhatsApp Quick Button */}
        <WhatsAppButton />

        {/* Footer */}
        <Footer setCurrentTab={setCurrentTab} />
      </div>
    </APIProvider>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <FirebaseProvider>
        <LanguageProvider>
          <AppShell />
        </LanguageProvider>
      </FirebaseProvider>
    </ErrorBoundary>
  );
}
