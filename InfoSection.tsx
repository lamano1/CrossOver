import { AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function InfoSection() {
  return (
    <Card className="bg-white/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-blue-600" />
          Comment ça fonctionne
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <p>
                Recherche automatique d'équivalents iOS pour vos applications Android
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div>
              <p>
                Suggestions basées sur les fonctionnalités et la catégorie
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <XCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div>
              <p>
                <strong>Important:</strong> La conversion directe d'applications Android (.apk) 
                vers iOS (.ipa) n'est pas possible. Android et iOS utilisent des architectures 
                et langages différents.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
          <p className="text-blue-800">
            💡 <strong>Astuce:</strong> Beaucoup d'applications populaires sont disponibles 
            sur les deux plateformes. Cette application vous aide à les trouver rapidement.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
