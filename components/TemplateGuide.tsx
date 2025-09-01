import { templateImages, templateData } from "./TemplateImages";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

// Guide pour la gestion des templates
export function TemplateGuide() {
  return (
    <div className="p-8 space-y-8 bg-gray-light">
      <h2 className="text-2xl font-bold text-gray-dark">Guide des templates</h2>
      
      <div className="bg-white-pure p-6 rounded-xl">
        <h3 className="text-lg font-semibold mb-4">Templates disponibles</h3>
        <div className="grid md:grid-cols-2 gap-6">
          
          {/* Sidebar UI Template */}
          <div className="space-y-3">
            <div className="aspect-video bg-gray-light rounded-lg overflow-hidden">
              <img 
                src={templateImages.sidebarUI} 
                alt="Sidebar UI Template"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-semibold">Sidebar UI Template</h4>
              <p className="text-sm text-gray-dark/70">Interface de navigation sidebar moderne</p>
              <div className="flex gap-2 mt-2">
                <Badge variant="secondary" className="text-xs">Interface</Badge>
                <Badge variant="secondary" className="text-xs">Navigation</Badge>
              </div>
              <code className="text-xs bg-gray-light px-2 py-1 rounded block mt-2">templateImages.sidebarUI</code>
            </div>
          </div>

          {/* Sport Mobile App */}
          <div className="space-y-3">
            <div className="aspect-video bg-gray-light rounded-lg overflow-hidden">
              <img 
                src={templateImages.sportMobileApp} 
                alt="Sport Mobile App"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h4 className="font-semibold">Sport Mobile App</h4>
              <p className="text-sm text-gray-dark/70">Kit UI complet pour app sport (12 écrans)</p>
              <div className="flex gap-2 mt-2">
                <Badge variant="secondary" className="text-xs">Mobile</Badge>
                <Badge variant="secondary" className="text-xs">Sport</Badge>
                <Badge variant="secondary" className="text-xs">UI Kit</Badge>
              </div>
              <code className="text-xs bg-gray-light px-2 py-1 rounded block mt-2">templateImages.sportMobileApp</code>
            </div>
          </div>
          
        </div>
      </div>

      <div className="bg-blue-electric/10 p-6 rounded-xl">
        <h4 className="font-semibold text-gray-dark mb-4">📋 Comment utiliser</h4>
        
        <div className="space-y-4">
          
          <div>
            <h5 className="font-medium text-gray-dark">1. Import des images</h5>
            <code className="block text-sm bg-white p-2 rounded mt-1">
              {`import { templateImages } from "./TemplateImages";`}
            </code>
          </div>

          <div>
            <h5 className="font-medium text-gray-dark">2. Utilisation dans un composant</h5>
            <code className="block text-sm bg-white p-2 rounded mt-1">
              {`<img 
  src={templateImages.sidebarUI}
  alt="Sidebar Template"
  className="w-full h-full object-cover"
/>`}
            </code>
          </div>

          <div>
            <h5 className="font-medium text-gray-dark">3. Utilisation des données complètes</h5>
            <code className="block text-sm bg-white p-2 rounded mt-1">
              {`import { templateData } from "./TemplateImages";

// Dans votre composant
{templateData.map(template => (
  <TemplateCard key={template.id} {...template} />
))}`}
            </code>
          </div>
          
        </div>
      </div>

      <div className="bg-violet-pastel/10 p-6 rounded-xl">
        <h4 className="font-semibold text-gray-dark mb-4">📊 Détails des templates</h4>
        <div className="grid md:grid-cols-2 gap-4">
          {templateData.map(template => (
            <Card key={template.id} className="p-4">
              <h5 className="font-semibold mb-2">{template.title}</h5>
              <div className="text-sm text-gray-dark/70 space-y-1">
                {template.specs && (
                  <>
                    <p>• <strong>Écrans:</strong> {template.specs.screens}</p>
                    <p>• <strong>Composants:</strong> {template.specs.components}</p>
                    <p>• <strong>Style:</strong> {template.specs.style}</p>
                  </>
                )}
                <p>• <strong>Prix:</strong> {template.price}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="bg-gray-light p-6 rounded-xl">
        <h4 className="font-semibold text-gray-dark mb-2">✨ Avantages du système</h4>
        <ul className="space-y-1 text-sm text-gray-dark/80">
          <li>• Images centralisées dans un seul fichier</li>
          <li>• Données de templates réutilisables</li>
          <li>• Évite la duplication des imports</li>
          <li>• TypeScript avec types définis</li>
          <li>• Maintenance simplifiée</li>
          <li>• Spécifications détaillées pour chaque template</li>
        </ul>
      </div>
      
    </div>
  );
}

// Exemples d'utilisation dans différents contextes
export const TEMPLATE_USAGE_EXAMPLES = {
  templateCard: `
  import { templateImages } from "./TemplateImages";
  
  <Card className="template-card">
    <img src={templateImages.sidebarUI} alt="Template" />
    <h3>Sidebar UI Template</h3>
  </Card>
  `,
  
  templateGrid: `
  import { templateData } from "./TemplateImages";
  
  <div className="grid md:grid-cols-2 gap-6">
    {templateData.map(template => (
      <TemplateCard key={template.id} {...template} />
    ))}
  </div>
  `,
  
  featuredTemplate: `
  import { templateData } from "./TemplateImages";
  
  const featuredTemplate = templateData.find(t => t.featured);
  
  <div className="hero-template">
    <img src={featuredTemplate?.image} alt="Featured" />
    <h2>{featuredTemplate?.title}</h2>
  </div>
  `
};