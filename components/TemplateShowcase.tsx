import { templateImages, templateData } from "./TemplateImages";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Eye, Download } from "lucide-react";

// Showcase des templates avec leurs vraies images
export function TemplateShowcase() {
  return (
    <div className="p-8 space-y-8 bg-gradient-to-br from-gray-light/50 to-violet-pastel/10">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-dark via-blue-electric to-violet-pastel bg-clip-text text-transparent">
          Templates Collection
        </h2>
        <p className="text-lg text-gray-dark/70 max-w-2xl mx-auto">
          Des templates professionnels avec leurs vraies captures d'écran
        </p>
      </div>

      {/* Grille des templates */}
      <div className="grid md:grid-cols-2 gap-8">
        {templateData.map((template) => (
          <Card key={template.id} className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border-0 bg-white">
            <div className="aspect-video relative overflow-hidden">
              <img
                src={template.image}
                alt={template.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-4 right-4">
                <Badge className="bg-white/90 text-gray-dark backdrop-blur-sm">
                  {template.price}
                </Badge>
              </div>
              {template.specs && (
                <div className="absolute bottom-4 left-4">
                  <Badge variant="secondary" className="bg-blue-electric/90 text-white">
                    {template.specs.screens}
                  </Badge>
                </div>
              )}
            </div>
            
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-dark">{template.title}</h3>
                <Badge variant="secondary" className="bg-blue-electric/10 text-blue-electric">
                  {template.category}
                </Badge>
              </div>
              
              <p className="text-gray-dark/70">{template.description}</p>
              
              {/* Spécifications techniques */}
              {template.specs && (
                <div className="bg-gray-light p-3 rounded-lg space-y-1">
                  <div className="text-sm text-gray-dark/80">
                    <strong>Composants:</strong> {template.specs.components}
                  </div>
                  <div className="text-sm text-gray-dark/80">
                    <strong>Style:</strong> {template.specs.style}
                  </div>
                </div>
              )}
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {template.tags.map((tag) => (
                  <span key={tag} className="inline-block px-2 py-1 bg-gray-light text-gray-dark text-xs rounded-md">
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button size="sm" className="flex-1">
                  <Eye className="w-4 h-4 mr-2" />
                  Aperçu
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Télécharger
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Récapitulatif des changements */}
      <div className="bg-white-pure p-6 rounded-xl shadow-lg">
        <h3 className="text-lg font-semibold text-gray-dark mb-4">📋 Récapitulatif des mises à jour</h3>
        <div className="grid md:grid-cols-2 gap-6">
          
          <div className="space-y-3">
            <h4 className="font-medium text-blue-electric">Templates mis à jour</h4>
            <ul className="space-y-2 text-sm text-gray-dark/80">
              <li>✅ Sidebar UI Template → Interface navigation moderne</li>
              <li>✅ Sport Mobile App → Kit UI 12 écrans sport</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-medium text-violet-pastel">Améliorations apportées</h4>
            <ul className="space-y-2 text-sm text-gray-dark/80">
              <li>• Images réelles des templates</li>
              <li>• Descriptions détaillées et précises</li>
              <li>• Spécifications techniques ajoutées</li>
              <li>• Tags optimisés pour chaque template</li>
              <li>• Système centralisé de gestion</li>
            </ul>
          </div>
          
        </div>
      </div>

      {/* Stats des templates */}
      <div className="grid grid-cols-3 gap-6">
        <div className="text-center bg-blue-electric/10 p-4 rounded-xl">
          <div className="text-2xl font-bold text-blue-electric">{templateData.length}</div>
          <div className="text-sm text-gray-dark/70">Templates</div>
        </div>
        <div className="text-center bg-violet-pastel/10 p-4 rounded-xl">
          <div className="text-2xl font-bold text-violet-pastel">14+</div>
          <div className="text-sm text-gray-dark/70">Écrans total</div>
        </div>
        <div className="text-center bg-gray-light p-4 rounded-xl">
          <div className="text-2xl font-bold text-gray-dark">100%</div>
          <div className="text-sm text-gray-dark/70">Gratuits</div>
        </div>
      </div>
    </div>
  );
}

// Export par défaut
export default TemplateShowcase;