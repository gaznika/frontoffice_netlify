import { Button } from "@/components/ui/button";
import { ArrowRight, Eye, Rocket, Globe2 } from "lucide-react";
import "./OurVision.css";

const OurVision = () => {
  return (
    <section className="our-vision">
      <div className="container mx-auto px-4">
        <div className="our-vision__content">
          <div className="our-vision__main">
            <div className="our-vision__icon">
              <Eye className="w-12 h-12" />
            </div>
            <h2 className="our-vision__title">
              Notre Vision
            </h2>
            <p className="our-vision__description">
              Être le leader africain des solutions de valorisation des déchets organiques 
              en énergie verte, contribuant à un écosystème énergétique durable et accessible 
              à tous, tout en créant de la valeur pour les communautés locales.
            </p>
            <div className="our-vision__cta">
              <Button variant="eco" size="xl">
                Rejoindre notre vision
                <ArrowRight className="ml-2" />
              </Button>
            </div>
          </div>
          
          <div className="our-vision__pillars">
            <div className="our-vision__pillar">
              <Rocket className="w-8 h-8 text-primary" />
              <h3>Leadership Technologique</h3>
              <p>Innovations constantes pour des solutions toujours plus efficaces</p>
            </div>
            <div className="our-vision__pillar">
              <Globe2 className="w-8 h-8 text-secondary" />
              <h3>Impact Continental</h3>
              <p>Expansion progressive sur tout le continent africain</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurVision;