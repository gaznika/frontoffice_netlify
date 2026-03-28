import "./SDGContributions.css";

const SDGContributions = () => {
  const sdgContributions = [
    {
      number: "7",
      title: "Énergie Propre et d'un Coût Abordable",
      description: "Production d'énergie renouvelable accessible à tous",
      color: "bg-yellow-500"
    },
    {
      number: "11",
      title: "Villes et Communautés Durables",
      description: "Gestion durable des déchets urbains et ruraux",
      color: "bg-orange-500"
    },
    {
      number: "12",
      title: "Consommation et Production Responsables",
      description: "Économie circulaire et valorisation des déchets",
      color: "bg-amber-600"
    },
    {
      number: "13",
      title: "Mesures Relatives à la Lutte contre les Changements Climatiques",
      description: "Réduction significative des émissions de gaz à effet de serre",
      color: "bg-green-600"
    },
    {
      number: "15",
      title: "Vie Terrestre",
      description: "Protection de l'environnement et de la biodiversité",
      color: "bg-green-500"
    },
    {
      number: "8",
      title: "Travail Décent et Croissance Économique",
      description: "Création d'emplois locaux et développement économique",
      color: "bg-red-500"
    }
  ];

  return (
    <section className="sdg-contributions">
      <div className="container mx-auto px-4">
        <div className="sdg-contributions__header">
          <h2 className="sdg-contributions__title">
            Nos Contributions aux ODD
          </h2>
          <p className="sdg-contributions__subtitle">
            GazNika s'engage activement dans la réalisation des Objectifs de Développement Durable 
            des Nations Unies à travers ses solutions innovantes.
          </p>
        </div>
        
        <div className="sdg-contributions__grid">
          {sdgContributions.map((sdg, index) => (
            <div key={index} className="sdg-contributions__card">
              <div className={`sdg-contributions__number ${sdg.color}`}>
                {sdg.number}
              </div>
              <div className="sdg-contributions__content">
                <h3 className="sdg-contributions__card-title">
                  ODD {sdg.number}
                </h3>
                <h4 className="sdg-contributions__card-subtitle">
                  {sdg.title}
                </h4>
                <p className="sdg-contributions__description">
                  {sdg.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="sdg-contributions__footer">
          <p className="sdg-contributions__footer-text">
            En choisissant GazNika, vous participez activement à la construction 
            d'un monde plus durable et équitable.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SDGContributions;