import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight } from "lucide-react";
import OrderDialog from "@/components/Order/OrderDialog";
import "./OurProducts/OurProducts.css";
const cubeImage = "/images/cube-biodigester.jpg";
const gasBottle = "/images/gas-bottle.jpg";

const OurProducts = () => {
  const products = [
    {
      id: "biodigesteur-gaznika",
      name: "Biodigesteur",
      image: cubeImage,
      description: "Système innovant de transformation des déchets organiques en biogaz",
      features: [
        "Connectivité IoT pour monitoring",
        "Capacité adaptable aux besoins",
        "Installation et maintenance incluses",
        "Formation utilisateur complète"
      ],
      price: 9375, // Prix en Ariary (MGA) — ajustez selon votre barème
      priceDisplay: "À partir de 9 375 Ar"
    },
    {
      id: "bouteille-gaz-vert",
      name: "Gaz en Bouteille",
      image: gasBottle,
      description: "Gaz naturel produit par nos biodigesteurs, écologique et économique",
      features: [
        "100% biogaz naturel",
        "Réduction de 80% des émissions CO²",
        "Compatible tous équipements",
        "Livraison à domicile"
      ],
      price: 32_000, // Exemple en Ariary (MGA) — à ajuster
      priceDisplay: "32 000 Ar / bouteille"
    }
  ];

  return (
    <section className="our-products">
      <div className="container mx-auto px-4">
        <div className="our-products__header">
          <h2 className="our-products__title">
            Nos Produits
          </h2>
          <p className="our-products__subtitle">
            Découvrez notre gamme complète de solutions écoresponsables 
            pour votre autonomie énergétique.
          </p>
        </div>
        
        <div className="our-products__grid">
          {products.map((product, index) => (
            <div
              key={index}
              className="our-products__card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="our-products__image-container">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="our-products__image"
                />
              </div>
              
              <div className="our-products__content">
                <h3 className="our-products__name">
                  {product.name}
                </h3>
                <p className="our-products__description">
                  {product.description}
                </p>
                
                <ul className="our-products__features">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="our-products__feature">
                      <CheckCircle className="our-products__feature-icon w-5 h-5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="our-products__footer">
                  <span className="our-products__price">
                    {product.priceDisplay}
                  </span>
                  <OrderDialog
                    product={product}
                    trigger={
                      <Button variant="eco" size="lg" className="group w-full">
                        Commander
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurProducts;