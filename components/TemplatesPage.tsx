import { ArrowLeft, Eye, Download, Smartphone, Zap, Sparkles } from "lucide-react";
import { TemplateFeatureCard } from "./TemplateFeatureCard";
import { Button } from "./ui/button";
import { TemplateCard, TemplateCardFeatured } from "./TemplateCard";
import { templateData } from "./TemplateImages";
import { ModernSphereBackground } from "./ModernSphereBackground";

interface TemplatesPageProps {
  onPageChange: (page: string) => void;
}

export function TemplatesPage({ onPageChange }: TemplatesPageProps) {
  const templates = templateData;

  return (
    <div className="min-h-screen pt-20">
      {/* Header Section */}
      <ModernSphereBackground 
        className="py-16 bg-gradient-to-br from-blue-gradient-start/10 via-violet-pastel/10 to-blue-electric/5"
        intensity="strong"
        pattern="focused"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <Button
              variant="ghost"
              onClick={() => onPageChange("home")}
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour à l'accueil
            </Button>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-dark via-blue-electric to-violet-pastel bg-clip-text text-transparent">
              Des Templates ?
            </h1>
            <p className="text-lg sm:text-xl text-gray-dark/70 max-w-3xl mx-auto">
              Mes templates allient originalité, esthétique et stratégie. Chaque template est conçu 
              pour capter l'attention, mettre en valeur votre contenu et maximiser vos conversions. 
              Passez à la vitesse supérieure avec un site qui attire et transforme vos visiteurs en clients.
            </p>
          </div>
        </div>
      </ModernSphereBackground>

      {/* Featured Templates */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-dark mb-8">Templates vedettes</h2>
            <div className="flex justify-center">
              {templates.slice(0, 1).map((template) => (
                <TemplateCardFeatured key={template.id} template={template} />
              ))}
            </div>
          </div>

          {/* All Templates Grid */}
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-dark">Tous les templates</h2>
            </div>
            
            {/* Templates Grid */}
            <div className="grid md:grid-cols-2 gap-8">
              {templates.map((template) => (
                <TemplateCard key={template.id} template={template} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-dark mb-4">
              Pourquoi choisir mes templates ?
            </h2>
            <p className="text-lg text-gray-dark/70 max-w-2xl mx-auto">
              Chaque template est pensé pour vous faire gagner du temps tout en garantissant des résultats professionnels
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <TemplateFeatureCard
              title="Responsive"
              description="Design adaptatif qui fonctionne parfaitement sur tous les appareils, du mobile au desktop"
              icon={Smartphone}
            />
            
            <TemplateFeatureCard
              title="Interactif"
              description="Animations fluides et interactions modernes pour une expérience utilisateur exceptionnelle"
              icon={Zap}
            />
            
            <TemplateFeatureCard
              title="Modern"
              description="Design contemporain suivant les dernières tendances et les meilleures pratiques UX/UI"
              icon={Sparkles}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-dark mb-4">
            Besoin d'un template sur mesure ?
          </h2>
          <p className="text-lg text-gray-dark/70 mb-8">
            Je peux créer un template personnalisé adapté à vos besoins spécifiques
          </p>
          <Button 
            onClick={() => onPageChange("contact")}
            size="lg"
            className="px-8 py-3 rounded-xl"
          >
            Demander un devis
          </Button>
        </div>
      </section>
    </div>
  );
}