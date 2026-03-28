import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import "./ContactUs.css";

const ContactUs = () => {
  return (
    <section id="contact" className="contact-us">
      <div className="container mx-auto px-4">
        <div className="contact-us__header">
          <h2 className="contact-us__title">
            Contactez-nous
          </h2>
          <p className="contact-us__subtitle">
            Prêt à passer à l'énergie verte ? Notre équipe est là pour vous accompagner 
            dans votre transition énergétique.
          </p>
        </div>
        
        <div className="contact-us__content">
          {/* Informations de contact */}
          <div className="contact-us__info">
            <h3 className="contact-us__info-title">
              Nos Coordonnées
            </h3>
            
            <div className="contact-us__info-grid">
              <div className="contact-us__info-item">
                <div className="contact-us__info-icon">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4>Adresse</h4>
                  <p>Antananarivo, Madagascar</p>
                </div>
              </div>
              
              <div className="contact-us__info-item">
                <div className="contact-us__info-icon">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4>Téléphone</h4>
                  <p>0377607136</p>
                </div>
              </div>
              
              <div className="contact-us__info-item">
                <div className="contact-us__info-icon">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>gaznikamdg.madagascar@gmail.com</p>
                </div>
              </div>
              
              <div className="contact-us__info-item">
                <div className="contact-us__info-icon">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4>Horaires</h4>
                  <p>Lun - Ven: 8h - 18h<br />Sam: 9h - 15h</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Formulaire de contact */}
          <div className="contact-us__form-container">
            <form className="contact-us__form">
              <div className="contact-us__form-grid">
                <div className="contact-us__form-group">
                  <label htmlFor="firstName">Prénom *</label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="contact-us__input"
                  />
                </div>
                
                <div className="contact-us__form-group">
                  <label htmlFor="lastName">Nom *</label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="contact-us__input"
                  />
                </div>
              </div>
              
              <div className="contact-us__form-grid">
                <div className="contact-us__form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="contact-us__input"
                  />
                </div>
                
                <div className="contact-us__form-group">
                  <label htmlFor="phone">Téléphone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="contact-us__input"
                  />
                </div>
              </div>
              
              <div className="contact-us__form-group">
                <label htmlFor="subject">Sujet *</label>
                <select id="subject" name="subject" required className="contact-us__input">
                  <option value="">Choisissez un sujet</option>
                  <option value="biodigester">Biodigesteur</option>
                  <option value="gas-bottles">Bouteilles de gaz</option>
                  <option value="partnership">Partenariat</option>
                  <option value="support">Support technique</option>
                  <option value="other">Autre</option>
                </select>
              </div>
              
              <div className="contact-us__form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="contact-us__textarea"
                  placeholder="Décrivez votre projet ou vos besoins..."
                ></textarea>
              </div>
              
              <Button type="submit" variant="eco" size="xl" className="contact-us__submit">
                Envoyer le message
                <Send className="ml-2" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;