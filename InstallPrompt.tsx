import { useState, useEffect } from 'react';
import { X, Download, Share } from 'lucide-react';
import { Button } from './ui/button';

export function InstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Détection iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    setIsIOS(iOS);

    // Vérifier si déjà installé
    const standalone = window.matchMedia('(display-mode: standalone)').matches;
    setIsStandalone(standalone);

    // Android install prompt
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      
      // Afficher le prompt après un court délai
      setTimeout(() => {
        if (!standalone) {
          setShowPrompt(true);
        }
      }, 3000);
    };

    window.addEventListener('beforeinstallprompt', handler);

    // Pour iOS, afficher le prompt si pas encore installé
    if (iOS && !standalone) {
      setTimeout(() => {
        setShowPrompt(true);
      }, 3000);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handler);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to install prompt: ${outcome}`);
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    // Se souvenir que l'utilisateur a fermé le prompt
    localStorage.setItem('installPromptDismissed', 'true');
  };

  // Ne pas afficher si déjà installé ou si l'utilisateur a déjà refusé
  if (isStandalone || !showPrompt || localStorage.getItem('installPromptDismissed')) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 max-w-md mx-auto animate-in slide-in-from-bottom duration-300">
      <div className="bg-white rounded-lg shadow-2xl border border-gray-200 p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Download className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-gray-900">Installer l'application</h3>
              <p className="text-gray-600 mt-0.5">
                {isIOS ? 'Ajoutez à l\'écran d\'accueil' : 'Installez sur votre appareil'}
              </p>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            className="text-gray-400 hover:text-gray-600 p-1"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isIOS ? (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
            <p className="text-blue-800 flex items-start gap-2">
              <Share className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span>
                Appuyez sur <strong>Partager</strong> <Share className="w-4 h-4 inline" /> 
                puis <strong>"Sur l'écran d'accueil"</strong>
              </span>
            </p>
          </div>
        ) : (
          <Button 
            onClick={handleInstallClick}
            className="w-full mb-2"
          >
            <Download className="w-4 h-4 mr-2" />
            Installer maintenant
          </Button>
        )}

        <button
          onClick={handleDismiss}
          className="text-gray-500 hover:text-gray-700 w-full text-center"
        >
          Plus tard
        </button>
      </div>
    </div>
  );
}
