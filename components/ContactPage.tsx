import { useState } from "react";
import { ArrowLeft, Mail, Instagram, Linkedin, Send, MapPin, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { toast } from "sonner@2.0.3";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ProfileImageContact } from "./ProfileImage";
import { ModernSphereBackground } from "./ModernSphereBackground";

interface ContactPageProps {
  onPageChange: (page: string) => void;
}

export function ContactPage({ onPageChange }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subjects: [] as string[],
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubjectToggle = (subject: string) => {
    setFormData(prev => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter(s => s !== subject)
        : [...prev.subjects, subject]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation basique
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      toast.error("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    // Préparation des données pour l'email
    const emailBody = `
Nom: ${formData.name}
Email: ${formData.email}
Sujets: ${formData.subjects.length > 0 ? formData.subjects.join(", ") : "Aucun sujet sélectionné"}

Message:
${formData.message}
    `.trim();

    // Création du lien mailto
    const mailtoLink = `mailto:dorianrichardpro@gmail.com?subject=Nouveau message depuis le site - ${formData.name}&body=${encodeURIComponent(emailBody)}`;
    
    // Ouverture du client email
    window.location.href = mailtoLink;
    
    // Message de confirmation
    toast.success("Votre client email va s'ouvrir pour envoyer le message !");
    
    // Reset du formulaire
    setFormData({ name: "", email: "", subjects: [], message: "" });
  };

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
              Contactez-moi
            </h1>
            <p className="text-lg sm:text-xl text-gray-dark/70 max-w-3xl mx-auto">
              Vous avez un projet en tête ? Discutons-en ! Je suis là pour transformer 
              vos idées en expériences digitales exceptionnelles.
            </p>
          </div>
        </div>
      </ModernSphereBackground>

      {/* Contact Section */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Contact Form */}
            <Card className="glassmorphism-enhanced p-8 rounded-2xl shadow-lg border-0 h-fit">
              <h2 className="text-2xl font-bold text-gray-dark mb-6 text-center">Envoyez-moi un message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Votre nom complet"
                    required
                    className="rounded-lg border-gray-200 focus:border-blue-electric focus:ring-blue-electric"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="votre@email.com"
                    required
                    className="rounded-lg border-gray-200 focus:border-blue-electric focus:ring-blue-electric"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Sujet (sélection multiple possible)</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {["Création de site", "E-commerce", "Design UX UI", "Autre"].map((subject) => (
                      <button
                        key={subject}
                        type="button"
                        onClick={() => handleSubjectToggle(subject)}
                        className={`p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                          formData.subjects.includes(subject)
                            ? "border-blue-electric bg-blue-electric text-white-pure"
                            : "border-gray-200 bg-white text-gray-dark hover:border-blue-electric/50"
                        }`}
                      >
                        {subject}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Décrivez votre projet en détail..."
                    rows={6}
                    required
                    className="rounded-lg border-gray-200 focus:border-blue-electric focus:ring-blue-electric resize-none"
                  />
                </div>

                <Button 
                  type="submit"
                  size="lg"
                  className="w-full rounded-lg"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Envoyer le message
                </Button>
              </form>
            </Card>

            {/* Contact Info & Profile */}
            <div className="space-y-8">
              {/* Profile Card with Contact Methods */}
              <Card className="glassmorphism-enhanced p-8 rounded-2xl shadow-lg border-0 text-center">
                <div className="space-y-6">
                  <ProfileImageContact />
                  <div>
                    <h3 className="text-xl font-bold text-gray-dark">Richard Dorian</h3>
                    <p className="text-gray-dark/70">UI/UX Designer Freelance</p>
                  </div>
                  
                  {/* Contact Methods - Same card */}
                  <div className="flex justify-center space-x-4 pt-4">
                    <a
                      href="mailto:dorianrichardpro@gmail.com"
                      className="w-12 h-12 bg-blue-electric rounded-lg flex items-center justify-center hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      <Mail className="h-5 w-5 text-white-pure" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/dorian-richard"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-blue-electric rounded-lg flex items-center justify-center hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      <Linkedin className="h-5 w-5 text-white-pure" />
                    </a>
                    <a
                      href="https://www.instagram.com/dorian.ux"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-blue-electric rounded-lg flex items-center justify-center hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                      <Instagram className="h-5 w-5 text-white-pure" />
                    </a>
                  </div>
                </div>
              </Card>

              {/* Availability & Location Block */}
              <Card className="glassmorphism-enhanced p-8 rounded-2xl shadow-lg border-0">
                <h4 className="font-bold text-gray-dark mb-6 text-center">Infos pratiques</h4>
                <div className="space-y-6">
                  {/* Availability */}
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-violet-pastel rounded-lg flex items-center justify-center">
                      <Clock className="h-5 w-5 text-white-pure" />
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-dark">Disponibilité</h5>
                      <p className="text-gray-dark/70">Lun - Ven, 9h - 18h</p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-electric rounded-lg flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-white-pure" />
                    </div>
                    <div>
                      <h5 className="font-medium text-gray-dark">Localisation</h5>
                      <p className="text-gray-dark/70">Tournai, Belgique</p>
                      <p className="text-gray-dark/70 text-sm">Disponible partout</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white-pure">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-dark mb-4">
              Questions fréquentes
            </h2>
            <p className="text-lg text-gray-dark/70">
              Quelques réponses aux questions les plus courantes
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="glassmorphism p-6 rounded-xl shadow-lg border-0">
              <h3 className="font-bold text-gray-dark mb-3">Quels sont vos délais ?</h3>
              <p className="text-gray-dark/70 text-sm">
                Les délais varient selon la complexité du projet. Comptez 2-4 semaines pour un site vitrine 
                et 4-8 semaines pour un e-commerce complet.
              </p>
            </Card>

            <Card className="glassmorphism p-6 rounded-xl shadow-lg border-0">
              <h3 className="font-bold text-gray-dark mb-3">Proposez-vous la maintenance ?</h3>
              <p className="text-gray-dark/70 text-sm">
                Oui ! Je propose des forfaits de maintenance pour assurer la sécurité, 
                les mises à jour et l'évolution de votre site.
              </p>
            </Card>

            <Card className="glassmorphism p-6 rounded-xl shadow-lg border-0">
              <h3 className="font-bold text-gray-dark mb-3">Travaillez-vous à l'international ?</h3>
              <p className="text-gray-dark/70 text-sm">
                Absolument ! Je travaille en remote avec des clients du monde entier. 
                Communication en français et anglais.
              </p>
            </Card>

            <Card className="glassmorphism p-6 rounded-xl shadow-lg border-0">
              <h3 className="font-bold text-gray-dark mb-3">Quels sont vos tarifs ?</h3>
              <p className="text-gray-dark/70 text-sm">
                Mes tarifs varient selon le projet. Je propose toujours un devis personnalisé 
                après une première discussion sur vos besoins.
              </p>
            </Card>
          </div>
        </div>
      </section>

    </div>
  );
}