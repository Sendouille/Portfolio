import { ProfileImage, ProfileImageHome, ProfileImageContact } from "./ProfileImage";

// Guide d'utilisation des composants ProfileImage
export function ProfileImageGuide() {
  return (
    <div className="p-8 space-y-8 bg-gray-light">
      <h2 className="text-2xl font-bold text-gray-dark">Guide des images de profil</h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* ProfileImage générique */}
        <div className="bg-white-pure p-6 rounded-xl space-y-4">
          <h3 className="text-lg font-semibold">ProfileImage - Générique</h3>
          <div className="flex justify-center space-x-6">
            <div className="text-center space-y-2">
              <ProfileImage size="sm" />
              <p className="text-sm text-gray-dark/70">Small (64px)</p>
            </div>
            <div className="text-center space-y-2">
              <ProfileImage size="md" />
              <p className="text-sm text-gray-dark/70">Medium (96px)</p>
            </div>
            <div className="text-center space-y-2">
              <ProfileImage size="lg" />
              <p className="text-sm text-gray-dark/70">Large (128px)</p>
            </div>
          </div>
          <code className="block text-xs bg-gray-light p-2 rounded">
            {'<ProfileImage size="lg" />'}
          </code>
        </div>

        {/* ProfileImageHome */}
        <div className="bg-white-pure p-6 rounded-xl space-y-4">
          <h3 className="text-lg font-semibold">ProfileImageHome</h3>
          <div className="flex justify-center">
            <div style={{ width: '150px' }}>
              <ProfileImageHome />
            </div>
          </div>
          <p className="text-sm text-gray-dark/70">Version optimisée pour la page d'accueil avec gradient de fond</p>
          <code className="block text-xs bg-gray-light p-2 rounded">
            {'<ProfileImageHome />'}
          </code>
        </div>

        {/* ProfileImageContact */}
        <div className="bg-white-pure p-6 rounded-xl space-y-4">
          <h3 className="text-lg font-semibold">ProfileImageContact</h3>
          <div className="flex justify-center">
            <ProfileImageContact />
          </div>
          <p className="text-sm text-gray-dark/70">Version optimisée pour la page de contact avec ring effect</p>
          <code className="block text-xs bg-gray-light p-2 rounded">
            {'<ProfileImageContact />'}
          </code>
        </div>

        {/* Sans effet hover */}
        <div className="bg-white-pure p-6 rounded-xl space-y-4">
          <h3 className="text-lg font-semibold">Sans effet grayscale</h3>
          <div className="flex justify-center">
            <ProfileImage size="lg" showHoverEffect={false} />
          </div>
          <p className="text-sm text-gray-dark/70">Version sans effet grayscale/hover</p>
          <code className="block text-xs bg-gray-light p-2 rounded">
            {'<ProfileImage showHoverEffect={false} />'}
          </code>
        </div>
        
      </div>

      <div className="bg-blue-electric/10 p-6 rounded-xl">
        <h4 className="font-semibold text-gray-dark mb-2">✨ Avantages de la centralisation</h4>
        <ul className="space-y-1 text-sm text-gray-dark/80">
          <li>• Une seule source pour l'image de profil</li>
          <li>• Changement facile dans tous les composants</li>
          <li>• Styles cohérents et réutilisables</li>
          <li>• Optimisation des performances</li>
        </ul>
      </div>
    </div>
  );
}

// Exemples d'utilisation dans d'autres contextes
export const PROFILE_IMAGE_EXAMPLES = {
  navigation: `
  // Dans la navigation
  <ProfileImage size="sm" className="ml-2" />
  `,
  
  testimonial: `
  // Dans un témoignage
  <ProfileImage size="md" showHoverEffect={false} />
  `,
  
  footer: `
  // Dans le footer
  <ProfileImage size="sm" className="opacity-80" />
  `,
  
  aboutSection: `
  // Section à propos personnalisée
  <ProfileImage 
    size="xl" 
    className="border-4 border-blue-electric/20" 
  />
  `
};