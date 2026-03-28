import { Shield, Users, Globe, Award } from "lucide-react";
import "./OurCommitments.css";

const OurCommitments = () => {
  const commitments = [
    {
      icon: Shield,
      title: "Qualité & Sécurité",
      description: "Nous garantissons des produits de haute qualité respectant les normes internationales de sécurité."
    },
    {
      icon: Users,
      title: "Service Client",
      description: "Un accompagnement personnalisé de l'installation à la maintenance, avec une équipe dédiée."
    },
    {
      icon: Globe,
      title: "Impact Environnemental",
      description: "Chaque solution contribue activement à la réduction de l'empreinte carbone et à la préservation de l'environnement."
    },
    {
      icon: Award,
      title: "Innovation Continue",
      description: "Recherche et développement constants pour améliorer nos technologies et proposer des solutions toujours plus efficaces."
    }
  ];

  return (
    <section className="our-commitments">
      <div className="container mx-auto px-4">
        <div className="our-commitments__header">
          <h2 className="our-commitments__title">
            Nos Engagements
          </h2>
          <p className="our-commitments__subtitle">
            Des promesses que nous tenons chaque jour pour construire 
            un avenir durable avec nos clients et partenaires.
          </p>
        </div>
        
        <div className="our-commitments__grid">
          {commitments.map((commitment, index) => (
            <div key={index} className="our-commitments__card group">
              <div className="our-commitments__icon">
                <commitment.icon className="w-8 h-8" />
              </div>
              <h3 className="our-commitments__card-title">
                {commitment.title}
              </h3>
              <p className="our-commitments__description">
                {commitment.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurCommitments;