import { useState } from 'react';
import { AppConverter } from './components/AppConverter';
import { AppList } from './components/AppList';
import { InfoSection } from './components/InfoSection';
import { InstallPrompt } from './components/InstallPrompt';
import { Smartphone, ArrowRight } from 'lucide-react';

export interface AndroidApp {
  id: string;
  name: string;
  packageName: string;
  category: string;
  icon?: string;
}

export interface IOSEquivalent {
  name: string;
  appStoreLink: string;
  similarity: number;
  description: string;
}

export interface ConvertedApp extends AndroidApp {
  iosEquivalent: IOSEquivalent;
  status: 'converted' | 'processing' | 'failed';
}

export default function App() {
  const [convertedApps, setConvertedApps] = useState<ConvertedApp[]>([]);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleAddConversion = (app: ConvertedApp) => {
    setConvertedApps(prev => [app, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Install Prompt */}
      <InstallPrompt />
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10 safe-top">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 sm:py-6">
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1 sm:gap-2">
              <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
              <span className="text-green-600">Android</span>
            </div>
            <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6 text-gray-400" />
            <div className="flex items-center gap-1 sm:gap-2">
              <Smartphone className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
              <span className="text-blue-600">iOS</span>
            </div>
          </div>
          <h1 className="text-center mt-2">App Migration Assistant</h1>
          <p className="text-center text-gray-600 mt-1 px-4">
            Trouvez des équivalents iOS pour vos applications Android préférées
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8 pb-safe">
        <div className="grid lg:grid-cols-2 gap-4 sm:gap-8">
          {/* Left Column - Info and Converter */}
          <div className="space-y-4 sm:space-y-6">
            <InfoSection />
            <AppConverter onAddConversion={handleAddConversion} />
          </div>

          {/* Right Column - Converted Apps List */}
          <div>
            <AppList apps={convertedApps} />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-8 sm:mt-16 bg-white/50 backdrop-blur-sm border-t border-gray-200 pb-safe">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 text-center text-gray-600">
          <p className="px-4">
            Note: Cette application trouve des équivalents iOS pour vos apps Android.
            La conversion directe d'APK vers iOS n'est pas techniquement possible.
          </p>
        </div>
      </footer>
    </div>
  );
}