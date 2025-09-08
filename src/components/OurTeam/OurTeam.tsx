import { Linkedin, Mail } from "lucide-react";
import "./OurTeam.css";

const OurTeam = () => {
  const teamMembers = [
    {
      name: "Natacha",
      role: "Directrice Générale & Fondatrice",
      image: "/images/team-natacha.svg",
      email: "natacha@gaznika.ci",
      linkedin: "#"
    },
    {
      name: "Luca",
      role: "Data Science",
      image: "/images/Luca.svg",
      email: "luca@gaznika.ci",
      linkedin: "#"
    },
    {
      name: "Jean-Louis",
      role: "Devellopeur Front-End",
      image: "/images/jein.svg",
      email: "jeanbaptiste@gaznika.ci",
      linkedin: "#"
    },
    {
      name: "Thania",
      role: "Responsable Financier",
      image: "/images/Thania.svg",
      email: "fatou@gaznika.ci",
      linkedin: "#"
    },
    {
      name: "Emma",
      role: "Responsable loT",
      image: "/images/Emma.svg",
      email: "ibrahim@gaznika.ci",
      linkedin: "#"
    },
    {
      name: "Joannie",
      role: "Design",
      image: "/images/Joannie.svg",
      email: "adjoa@gaznika.ci",
      linkedin: "#"
    },
    {
      name: "Hardy",
      role: "Devellopeur Full Stack",
      image: "/images/Hardy.svg",
      email: "samuel@gaznika.ci",
      linkedin: "#"
    },
    {
      name: "Toavina",
      role: "Technicien Electronique",
      image: "/images/Toavina.svg",
      email: "mariam@gaznika.ci",
      linkedin: "#"
    }
  ];

  return (
    <section className="our-team">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 right-10 w-24 h-24 bg-primary/5 rounded-full animate-float"></div>
        <div className="absolute bottom-40 left-20 w-32 h-32 bg-secondary/5 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-accent/5 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="our-team__header">
          <h2 className="our-team__title">
            Notre Équipe
          </h2>
          <p className="our-team__subtitle">
            Une équipe passionnée et experte, unie par la vision d'un avenir énergétique 
            durable et accessible pour tous en Afrique.
          </p>
        </div>
        
        <div className="our-team__grid">
          {teamMembers.map((member, index) => (
            <div key={index} className={`our-team__card ${member.image.endsWith('.svg') ? 'jein-card' : ''}`} style={{animationDelay: `${index * 100}ms`}}>
              <div className={`our-team__image-container ${member.image.endsWith('.svg') ? 'jein-container' : ''}`}>
                <img 
                  src={member.image}
                  alt={member.name}
                  className="our-team__image"
                />
                <div className="our-team__overlay">
                  <div className="our-team__social">
                    <a href={`mailto:${member.email}`} className="our-team__social-link">
                      <Mail className="w-5 h-5" />
                    </a>
                    <a href={member.linkedin} className="our-team__social-link">
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
              <div className="our-team__info">
                <h3 className="our-team__name">
                  {member.name}
                </h3>
                <p className="our-team__role">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;