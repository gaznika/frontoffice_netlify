import "./OurPartners.css";

const OurPartners = () => {
  const partners = [
    {
      name: "AWS",
      logo: "/images/aws.png",
      category: "Cloud"
    },
    {
      name: "Meta",
      logo: "/images/meta.png",
      category: "Technologie"
    },
    {
      name: "EY",
      logo: "/images/EY.png",
      category: "Conseil"
    },
    {
      name: "Orange Summer Challenge",
      logo: "/images/osc.png",
      category: "Challenge"
    },
  ];

  const partnerCategories = [
    "Cloud",
    "Technologie",
    "Conseil",
    "Challenge",
    "Télécoms"
  ];

  return (
    <section className="our-partners">
      <div className="container mx-auto px-4">
        <div className="our-partners__header">
          <h2 className="our-partners__title">
            Nos Partenaires
          </h2>
          <p className="our-partners__subtitle">
            Nous collaborons avec des organismes de renom pour maximiser 
            notre impact et accélérer la transition énergétique en Afrique.
          </p>
        </div>
        
        <div className="our-partners__categories">
          {partnerCategories.map((category, index) => (
            <span key={index} className="our-partners__category">
              {category}
            </span>
          ))}
        </div>
        
        <div className="our-partners__marquee" aria-label="Logos de nos partenaires">
          <div className="our-partners__track">
            {partners.map((partner, index) => (
              <div key={`p-${index}`} className="our-partners__item" title={partner.name}>
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="our-partners__item-logo"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <div className="our-partners__track our-partners__track--clone" aria-hidden="true">
            {partners.map((partner, index) => (
              <div key={`c-${index}`} className="our-partners__item" title={partner.name}>
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="our-partners__item-logo"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
        
        <div className="our-partners__cta">
          <p className="our-partners__cta-text">
            Vous souhaitez devenir partenaire ?
          </p>
          <a href="#contact" className="our-partners__cta-link">
            Contactez-nous
          </a>
        </div>
      </div>
    </section>
  );
};

export default OurPartners;