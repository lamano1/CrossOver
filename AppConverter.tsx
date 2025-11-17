import { useState } from 'react';
import { Search, Loader2, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ConvertedApp } from '../App';

interface AppConverterProps {
  onAddConversion: (app: ConvertedApp) => void;
}

// Base de données simulée d'équivalents iOS
const appDatabase: Record<string, { iosEquivalent: string; appStoreLink: string; similarity: number; description: string }> = {
  'whatsapp': {
    iosEquivalent: 'WhatsApp Messenger',
    appStoreLink: 'https://apps.apple.com/app/whatsapp-messenger/id310633997',
    similarity: 100,
    description: 'Application identique disponible sur iOS'
  },
  'instagram': {
    iosEquivalent: 'Instagram',
    appStoreLink: 'https://apps.apple.com/app/instagram/id389801252',
    similarity: 100,
    description: 'Application identique disponible sur iOS'
  },
  'tiktok': {
    iosEquivalent: 'TikTok',
    appStoreLink: 'https://apps.apple.com/app/tiktok/id835599320',
    similarity: 100,
    description: 'Application identique disponible sur iOS'
  },
  'spotify': {
    iosEquivalent: 'Spotify',
    appStoreLink: 'https://apps.apple.com/app/spotify/id324684580',
    similarity: 100,
    description: 'Application identique disponible sur iOS'
  },
  'netflix': {
    iosEquivalent: 'Netflix',
    appStoreLink: 'https://apps.apple.com/app/netflix/id363590051',
    similarity: 100,
    description: 'Application identique disponible sur iOS'
  },
  'gmail': {
    iosEquivalent: 'Gmail',
    appStoreLink: 'https://apps.apple.com/app/gmail/id422689480',
    similarity: 100,
    description: 'Application identique disponible sur iOS'
  },
  'chrome': {
    iosEquivalent: 'Google Chrome',
    appStoreLink: 'https://apps.apple.com/app/google-chrome/id535886823',
    similarity: 100,
    description: 'Application identique disponible sur iOS'
  },
  'maps': {
    iosEquivalent: 'Google Maps',
    appStoreLink: 'https://apps.apple.com/app/google-maps/id585027354',
    similarity: 95,
    description: 'Navigation GPS complète'
  },
  'youtube': {
    iosEquivalent: 'YouTube',
    appStoreLink: 'https://apps.apple.com/app/youtube/id544007664',
    similarity: 100,
    description: 'Application identique disponible sur iOS'
  },
  'facebook': {
    iosEquivalent: 'Facebook',
    appStoreLink: 'https://apps.apple.com/app/facebook/id284882215',
    similarity: 100,
    description: 'Application identique disponible sur iOS'
  }
};

export function AppConverter({ onAddConversion }: AppConverterProps) {
  const [appName, setAppName] = useState('');
  const [packageName, setPackageName] = useState('');
  const [category, setCategory] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConvert = async () => {
    if (!appName.trim()) return;

    setIsProcessing(true);

    // Simulation d'un délai de traitement
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Recherche d'un équivalent
    const searchKey = appName.toLowerCase().replace(/\s+/g, '');
    const match = Object.entries(appDatabase).find(([key]) => 
      searchKey.includes(key) || key.includes(searchKey)
    );

    const convertedApp: ConvertedApp = {
      id: Date.now().toString(),
      name: appName,
      packageName: packageName || `com.example.${appName.toLowerCase().replace(/\s+/g, '')}`,
      category: category || 'Autre',
      iosEquivalent: match ? {
        name: match[1].iosEquivalent,
        appStoreLink: match[1].appStoreLink,
        similarity: match[1].similarity,
        description: match[1].description
      } : {
        name: `Alternative iOS pour ${appName}`,
        appStoreLink: 'https://www.apple.com/app-store/',
        similarity: 70,
        description: 'Recherche manuelle recommandée sur l\'App Store'
      },
      status: 'converted'
    };

    onAddConversion(convertedApp);
    setIsProcessing(false);
    
    // Reset form
    setAppName('');
    setPackageName('');
    setCategory('');
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-600" />
          Rechercher un équivalent iOS
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="appName">Nom de l'application Android</Label>
          <Input
            id="appName"
            placeholder="Ex: WhatsApp, Instagram, TikTok..."
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            disabled={isProcessing}
            className="text-base" 
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="packageName">Nom du package (optionnel)</Label>
          <Input
            id="packageName"
            placeholder="Ex: com.whatsapp"
            value={packageName}
            onChange={(e) => setPackageName(e.target.value)}
            disabled={isProcessing}
            className="text-base"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Catégorie</Label>
          <Select value={category} onValueChange={setCategory} disabled={isProcessing}>
            <SelectTrigger id="category" className="text-base">
              <SelectValue placeholder="Sélectionner une catégorie" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="social">Réseaux sociaux</SelectItem>
              <SelectItem value="communication">Communication</SelectItem>
              <SelectItem value="entertainment">Divertissement</SelectItem>
              <SelectItem value="productivity">Productivité</SelectItem>
              <SelectItem value="games">Jeux</SelectItem>
              <SelectItem value="photo">Photo & Vidéo</SelectItem>
              <SelectItem value="music">Musique</SelectItem>
              <SelectItem value="navigation">Navigation</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button 
          onClick={handleConvert} 
          disabled={!appName.trim() || isProcessing}
          className="w-full h-12 text-base"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Recherche en cours...
            </>
          ) : (
            <>
              <Search className="w-5 h-5 mr-2" />
              Rechercher l'équivalent iOS
            </>
          )}
        </Button>

        <div className="bg-gray-50 rounded-lg p-3 text-gray-600">
          <p>
            <strong>Exemples populaires:</strong> WhatsApp, Instagram, TikTok, 
            Spotify, Netflix, Gmail, Chrome, YouTube, Facebook
          </p>
        </div>
      </CardContent>
    </Card>
  );
}