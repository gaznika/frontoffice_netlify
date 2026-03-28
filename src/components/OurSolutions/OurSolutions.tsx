import { Button } from "@/components/ui/button";
import { Recycle, Zap, Leaf, Factory } from "lucide-react";
import "./OurSolutions.css";

const OurSolutions = () => {
  const solutions = [
    {
      icon: Recycle,
      title: "Transformation des Déchets",
      description: "Conversion efficace des déchets organiques en ressources énergétiques durables grâce à nos biodigesteurs innovants.",
      benefits: ["Réduction de 90% des déchets", "Production continue de biogaz", "Fertilisant naturel en sous-produit"]
    },
    {
      icon: Zap,
      title: "Énergie Verte",
      description: "Production d'énergie propre et renouvelable pour l'autonomie énergétique des foyers et entreprises.",
      benefits: ["Économies jusqu'à 70%", "Énergie 100% renouvelable", "Indépendance énergétique"]
    },
    {
      icon: Leaf,
      title: "Impact Environnemental",
      description: "Solutions écologiques contribuant à la réduction des émissions de CO² et à la protection de l'environnement.",
      benefits: ["Réduction CO² 80%", "Préservation des forêts", "Économie circulaire"]
    },
    {
      icon: Factory,
      title: "Solutions Industrielles",
      description: "Systèmes adaptés aux grandes installations pour traiter d'importants volumes de déchets organiques.",
      benefits: ["Capacité modulable", "Monitoring IoT", "Maintenance incluse"]
    }
  ];

  return (
    <section className="our-solutions">
      <div className="container mx-auto px-4">
        <div className="our-solutions__header">
          <h2 className="our-solutions__title">
            Nos Solutions
          </h2>
          <p className="our-solutions__subtitle">
            Des solutions innovantes et durables pour transformer vos déchets organiques 
            en énergie verte, tout en préservant l'environnement.
          </p>
        </div>
        
        <div className="our-solutions__grid">
          {solutions.map((solution, index) => (
            <div key={index} className="our-solutions__card">
              <div className="our-solutions__icon">
                <solution.icon className="w-8 h-8" />
              </div>
              <h3 className="our-solutions__card-title">
                {solution.title}
              </h3>
              <p className="our-solutions__description">
                {solution.description}
              </p>
              <ul className="our-solutions__benefits">
                {solution.benefits.map((benefit, benefitIndex) => (
                  <li key={benefitIndex} className="our-solutions__benefit">
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="our-solutions__cta">
          <Button variant="eco" size="xl">
            Découvrir nos solutions
          </Button>
        </div>
      </div>
    </section>
  );
};

export default OurSolutions;