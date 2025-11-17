import { ExternalLink, Smartphone, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ConvertedApp } from '../App';

interface AppListProps {
  apps: ConvertedApp[];
}

export function AppList({ apps }: AppListProps) {
  if (apps.length === 0) {
    return (
      <Card className="bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Applications converties</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-gray-500">
            <Smartphone className="w-16 h-16 mx-auto mb-4 opacity-20" />
            <p>Aucune recherche effectuée</p>
            <p className="mt-2">
              Commencez par rechercher un équivalent iOS pour une application Android
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getSimilarityColor = (similarity: number) => {
    if (similarity >= 90) return 'text-green-600';
    if (similarity >= 70) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getSimilarityBadgeVariant = (similarity: number): "default" | "secondary" | "destructive" | "outline" => {
    if (similarity >= 90) return 'default';
    if (similarity >= 70) return 'secondary';
    return 'outline';
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Applications converties ({apps.length})</span>
          <TrendingUp className="w-5 h-5 text-green-600" />
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {apps.map((app) => (
            <div
              key={app.id}
              className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                {/* Android App Info */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Smartphone className="w-4 h-4 text-green-600" />
                      <span className="text-gray-500">Android</span>
                    </div>
                    <h3 className="text-gray-900">{app.name}</h3>
                    {app.packageName && (
                      <p className="text-gray-500 mt-1">{app.packageName}</p>
                    )}
                  </div>
                  <Badge variant="outline">{app.category}</Badge>
                </div>

                {/* Arrow */}
                <div className="flex items-center justify-center">
                  <div className="w-full h-px bg-gradient-to-r from-green-200 via-blue-200 to-blue-400"></div>
                </div>

                {/* iOS Equivalent */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Smartphone className="w-4 h-4 text-blue-600" />
                    <span className="text-gray-500">iOS</span>
                  </div>
                  <h3 className="text-gray-900 mb-2">
                    {app.iosEquivalent.name}
                  </h3>
                  
                  {/* Similarity Score */}
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Compatibilité</span>
                      <span className={`${getSimilarityColor(app.iosEquivalent.similarity)}`}>
                        {app.iosEquivalent.similarity}%
                      </span>
                    </div>
                    <Progress value={app.iosEquivalent.similarity} className="h-2" />
                  </div>

                  <p className="text-gray-600 mb-3">
                    {app.iosEquivalent.description}
                  </p>

                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full h-11"
                    asChild
                  >
                    <a 
                      href={app.iosEquivalent.appStoreLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Voir sur l'App Store
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}