import { Heart, Target, Lightbulb, Handshake } from "lucide-react";
import "./OurValues.css";

const OurValues = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description: "L'amour de l'environnement et de l'innovation guide chacune de nos actions pour créer un impact positif durable."
    },
    {
      icon: Target,
      title: "Excellence",
      description: "Nous visons toujours la perfection dans nos produits et services pour dépasser les attentes de nos clients."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "La créativité et la recherche permanente de solutions nouvelles sont au cœur de notre démarche entrepreneuriale."
    },
    {
      icon: Handshake,
      title: "Partenariat",
      description: "Nous croyons en la force des collaborations pour amplifier notre impact et créer ensemble un avenir meilleur."
    }
  ];

  return (
    <section className="our-values">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 right-10 w-24 h-24 bg-primary/5 rounded-full animate-float"></div>
        <div className="absolute bottom-40 left-20 w-32 h-32 bg-secondary/5 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-accent/5 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="our-values__header">
          <h2 className="our-values__title">
            Nos Valeurs
          </h2>
          <p className="our-values__subtitle">
            Les principes fondamentaux qui définissent notre identité 
            et orientent nos décisions au quotidien.
          </p>
        </div>
        
        <div className="our-values__grid">
          {values.map((value, index) => (
            <div key={index} className="our-values__card group">
              <div className="our-values__content">
                <div className="our-values__icon">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="our-values__card-title">
                  {value.title}
                </h3>
                <p className="our-values__description">
                  {value.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurValues;