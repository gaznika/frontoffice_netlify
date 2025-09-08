import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <span className="text-2xl font-bold">GazNika</span>
            </div>
            <p className="text-white/80 mb-6">
              Transformons ensemble les déchets organiques en énergie verte 
              pour un avenir durable et prospère.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="text-white hover:text-secondary">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:text-secondary">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:text-secondary">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-white hover:text-secondary">
                <Instagram className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Liens Rapides</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">À propos</a></li>
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">Nos solutions</a></li>
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">Nos produits</a></li>
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">Notre équipe</a></li>
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">Partenaires</a></li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">Biodigesteurs</a></li>
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">Bouteilles de gaz</a></li>
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">Installation</a></li>
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">Maintenance</a></li>
              <li><a href="#" className="text-white/80 hover:text-secondary transition-colors">Formation</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Nos Coordonnées</h3>
            <div className="space-y-4">
              <div className="contact-footer__info-item flex items-start space-x-3">
                <div className="contact-footer__info-icon bg-secondary/20 rounded-full p-2 flex-shrink-0">
                  <MapPin className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Adresse</h4>
                  <p className="text-white/80">Antananarivo, Madagascar</p>
                </div>
              </div>
              <div className="contact-footer__info-item flex items-start space-x-3">
                <div className="contact-footer__info-icon bg-secondary/20 rounded-full p-2 flex-shrink-0">
                  <Phone className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Téléphone</h4>
                  <p className="text-white/80">0377607136</p>
                </div>
              </div>
              <div className="contact-footer__info-item flex items-start space-x-3">
                <div className="contact-footer__info-icon bg-secondary/20 rounded-full p-2 flex-shrink-0">
                  <Mail className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Email</h4>
                  <p className="text-white/80">gaznikamdg.madagascar@gmail.com</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <Button variant="eco" size="lg" className="w-full">
                Nous contacter
              </Button>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm mb-4 md:mb-0">
              © 2024 GazNika. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-white/60 hover:text-secondary transition-colors">
                Politique de confidentialité
              </a>
              <a href="#" className="text-white/60 hover:text-secondary transition-colors">
                Conditions d'utilisation
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;