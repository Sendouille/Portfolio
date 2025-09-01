import { VimeoBackground, VimeoBackgroundBranded, VimeoSection } from "./VimeoBackground";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

// Exemple d'utilisation dans différents contextes
export function VimeoExamples() {
  return (
    <div className="space-y-20">
      
      {/* 1. Hero Section avec vidéo Vimeo */}
      <VimeoBackgroundBranded
        videoId="VOTRE_VIDEO_ID" // Remplacez par votre ID Vimeo
        posterImage="https://images.unsplash.com/photo-1748801583998-c693323e6305"
        className="h-screen flex items-center justify-center"
      >
        <div className="text-center text-white-pure space-y-6 max-w-4xl px-8">
          <h1 className="text-5xl font-bold">
            Design UI/UX qui convertit
          </h1>
          <p className="text-xl opacity-90">
            Créons ensemble des expériences digitales exceptionnelles
          </p>
          <Button size="lg" className="px-8 py-4">
            Découvrir mes services
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </VimeoBackgroundBranded>

      {/* 2. Section avec vidéo visible et contrôles */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-4xl mx-auto px-8">
          <VimeoSection
            videoId="VOTRE_VIDEO_ID"
            title="Découvrez mon processus créatif"
            description="Une présentation complète de ma méthode de travail pour créer des designs qui convertissent."
            aspectRatio="16/9"
          />
        </div>
      </section>

      {/* 3. Section portfolio avec vidéo de fond */}
      <VimeoBackground
        videoId="VOTRE_VIDEO_ID"
        posterImage="https://images.unsplash.com/photo-1634084462412-b54873c0a56d"
        className="py-40"
        overlay={true}
        overlayOpacity={0.6}
        quality="1080p"
      >
        <div className="max-w-6xl mx-auto px-8 text-center text-white-pure">
          <h2 className="text-4xl font-bold mb-6">
            Portfolio créatif
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Explorez mes créations les plus récentes
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Cartes portfolio ici */}
          </div>
        </div>
      </VimeoBackground>

    </div>
  );
}

// Guide d'utilisation
export const VIMEO_INTEGRATION_GUIDE = {
  
  // Comment obtenir l'ID de votre vidéo Vimeo
  videoId: {
    description: "Extrayez l'ID de l'URL Vimeo",
    examples: [
      "https://vimeo.com/123456789 → videoId: '123456789'",
      "https://vimeo.com/showcase/123456789 → videoId: '123456789'",
      "https://player.vimeo.com/video/123456789 → videoId: '123456789'"
    ]
  },

  // Paramètres de qualité disponibles
  qualityOptions: [
    "auto - Qualité automatique selon la connexion",
    "240p - Très basse qualité, chargement rapide",
    "360p - Basse qualité",
    "540p - Qualité moyenne",
    "720p - Haute définition",
    "1080p - Très haute définition"
  ],

  // Conseils d'optimisation
  optimizationTips: [
    "Utilisez 'auto' pour la qualité sur mobile",
    "Ajoutez toujours une posterImage pour le fallback",
    "Pour le background, utilisez quality='720p' max",
    "Activez l'overlay pour améliorer la lisibilité du texte",
    "Testez la vidéo sur différentes connexions"
  ],

  // Paramètres Vimeo avancés
  vimeoParameters: {
    background: "1 = Mode background (sans contrôles), 0 = Mode normal",
    autoplay: "1 = Lecture automatique, 0 = Manuel",
    loop: "1 = Lecture en boucle, 0 = Une seule fois",
    muted: "1 = Son coupé, 0 = Son activé",
    byline: "0 = Masquer les infos auteur, 1 = Afficher",
    portrait: "0 = Masquer l'avatar, 1 = Afficher",
    title: "0 = Masquer le titre, 1 = Afficher",
    controls: "0 = Masquer les contrôles, 1 = Afficher"
  }
};