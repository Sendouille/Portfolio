// Guide de dépannage pour les vidéos en arrière-plan

export const VIDEO_TROUBLESHOOTING = {
  
  // Problèmes courants et solutions
  commonIssues: {
    
    vimeoNotLoading: {
      problem: "La vidéo Vimeo ne se charge pas",
      solutions: [
        "Vérifiez que l'ID vidéo est correct (ex: '123456789')",
        "Assurez-vous que la vidéo est publique ou embeddable",
        "Testez l'URL manuellement : https://player.vimeo.com/video/VOTRE_ID",
        "Utilisez FallbackBackgroundBranded temporairement"
      ]
    },
    
    performanceIssues: {
      problem: "Problèmes de performance avec la vidéo",
      solutions: [
        "Réduisez la qualité : quality='540p' au lieu de '1080p'",
        "Augmentez overlayOpacity pour réduire la visibilité",
        "Utilisez une image poster optimisée",
        "Considérez utiliser AnimatedBackground à la place"
      ]
    },
    
    mobileIssues: {
      problem: "Problèmes sur mobile",
      solutions: [
        "Les vidéos autoplay peuvent être bloquées sur mobile",
        "Utilisez toujours muted='1' pour l'autoplay",
        "Ajoutez une image poster de qualité",
        "Testez avec FallbackBackground sur mobile"
      ]
    }
  },

  // Solutions de fallback
  fallbackOptions: {
    
    option1: {
      name: "FallbackBackground - Arrière-plan simple",
      description: "Image de fond avec formes organiques animées",
      usage: `
      import { FallbackBackgroundBranded } from "./FallbackBackground";
      
      <FallbackBackgroundBranded
        posterImage="URL_DE_VOTRE_IMAGE"
        className="h-screen flex items-center"
      >
        {/* Contenu */}
      </FallbackBackgroundBranded>
      `
    },
    
    option2: {
      name: "AnimatedBackground - Images animées",
      description: "Alternance d'images avec effets",
      usage: `
      import { AnimatedBackground } from "./AnimatedBackground";
      
      <AnimatedBackground
        images={["image1.jpg", "image2.jpg", "image3.jpg"]}
        className="h-screen flex items-center"
      >
        {/* Contenu */}
      </AnimatedBackground>
      `
    },
    
    option3: {
      name: "CSS Background - Simple gradient",
      description: "Gradient CSS avec formes organiques",
      usage: `
      <section className="relative h-screen bg-gradient-to-br from-blue-gradient-start/10 via-white-pure to-violet-pastel/15">
        <div className="absolute inset-0">
          <div className="organic-shape-brand-1 top-1/4 right-1/4"></div>
          <div className="organic-shape-brand-2 bottom-1/3 right-1/2"></div>
          <div className="organic-shape-brand-3 top-1/2 right-1/3"></div>
        </div>
        {/* Contenu */}
      </section>
      `
    }
  },

  // Instructions pour basculer rapidement
  quickFix: {
    description: "Pour basculer rapidement vers un arrière-plan sans vidéo",
    steps: [
      "1. Ouvrez /components/HomePage.tsx",
      "2. Trouvez la ligne : const BackgroundComponent = VimeoBackgroundBranded;",
      "3. Remplacez par : const BackgroundComponent = FallbackBackgroundBranded;",
      "4. Sauvegardez le fichier"
    ]
  }
};

// Composant de test pour diagnostiquer les problèmes
export function VideoTest() {
  return (
    <div className="p-8 space-y-6 bg-gray-light">
      <h2 className="text-2xl font-bold text-gray-dark">Test des composants vidéo</h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Test Vimeo */}
        <div className="bg-white-pure p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4">Test Vimeo Background</h3>
          <div className="aspect-video bg-gray-light rounded-lg flex items-center justify-center">
            <p className="text-gray-dark/70">Zone de test Vimeo</p>
          </div>
        </div>
        
        {/* Test Fallback */}
        <div className="bg-white-pure p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4">Test Fallback Background</h3>
          <div className="aspect-video bg-gradient-to-br from-blue-gradient-start/20 to-violet-pastel/30 rounded-lg flex items-center justify-center">
            <p className="text-white-pure font-semibold">Fallback OK</p>
          </div>
        </div>
        
      </div>
      
      <div className="bg-white-pure p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-4">Guide de dépannage</h3>
        <ul className="space-y-2 text-gray-dark/80">
          <li>• Si la vidéo ne se charge pas → Vérifiez l'ID Vimeo</li>
          <li>• Si c'est lent → Réduisez la qualité vidéo</li>
          <li>• Si ça ne marche pas → Utilisez FallbackBackground</li>
        </ul>
      </div>
      
    </div>
  );
}