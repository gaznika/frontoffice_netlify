import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container mx-auto px-4">
        <div className="footer__content">
          {/* Company Info */}
          <div className="footer__section">
            <div className="footer__logo">
                <span className="footer__logo-text">GazNika</span>
              </div>
              <p className="footer__description">
              Transformons ensemble les déchets organiques en énergie verte 
              pour un avenir durable et prospère.
            </p>
            <div className="footer__social">
              <Button variant="ghost" size="icon" className="footer__social-btn">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="footer__social-btn">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="footer__social-btn">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="footer__social-btn">
                <Instagram className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="footer__section">
            <h3 className="footer__section-title">Liens Rapides</h3>
            <ul className="footer__links">
              <li><a href="#solutions" className="footer__link">Nos solutions</a></li>
              <li><a href="#produits" className="footer__link">Nos produits</a></li>
              <li><a href="#equipe" className="footer__link">Notre équipe</a></li>
              <li><a href="#contact" className="footer__link">Contact</a></li>
            </ul>
          </div>
          
          {/* Services */}
          <div className="footer__section">
            <h3 className="footer__section-title">Services</h3>
            <ul className="footer__links">
              <li><a href="#" className="footer__link">Biodigesteurs</a></li>
              <li><a href="#" className="footer__link">Bouteilles de gaz</a></li>
              <li><a href="#" className="footer__link">Installation</a></li>
              <li><a href="#" className="footer__link">Maintenance</a></li>
              <li><a href="#" className="footer__link">Formation</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div className="footer__section">
            <h3 className="footer__section-title">Nos Coordonnées</h3>
            <div className="footer__contact">
              <div className="footer__contact-item">
                <div className="footer__contact-icon-container">
                  <MapPin className="footer__contact-icon" />
                </div>
                <div className="footer__contact-info">
                  <h4 className="footer__contact-label">Adresse</h4>
                  <span className="footer__contact-text">Antananarivo, Madagascar</span>
                </div>
              </div>
              <div className="footer__contact-item">
                <div className="footer__contact-icon-container">
                  <Phone className="footer__contact-icon" />
                </div>
                <div className="footer__contact-info">
                  <h4 className="footer__contact-label">Téléphone</h4>
                  <span className="footer__contact-text">0377607136</span>
                </div>
              </div>
              <div className="footer__contact-item">
                <div className="footer__contact-icon-container">
                  <Mail className="footer__contact-icon" />
                </div>
                <div className="footer__contact-info">
                  <h4 className="footer__contact-label">Email</h4>
                  <span className="footer__contact-text">gaznikamdg.madagascar@gmail.com</span>
                </div>
              </div>
            </div>
            
            <div className="footer__cta">
              <Button variant="eco" size="lg" className="footer__cta-btn">
                Nous contacter
              </Button>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="footer__bottom">
          <div className="footer__bottom-content">
            <p className="footer__copyright">
              © 2024 GazNika. Tous droits réservés.
            </p>
            <div className="footer__legal">
              <a href="#" className="footer__legal-link">
                Politique de confidentialité
              </a>
              <a href="#" className="footer__legal-link">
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