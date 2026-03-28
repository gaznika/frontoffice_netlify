'use client'

import { CheckCircle, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import OrderDialog from '@/components/Order/OrderDialog'

export default function OurProducts() {
  const products = [
    {
      id: 'biodigesteur-gaznika',
      name: 'Biodigesteur',
      image: '/images/cube-biodigester.jpg',
      description: 'Système innovant de transformation des déchets organiques en biogaz',
      features: [
        'Connectivité IoT pour monitoring',
        'Capacité adaptable aux besoins',
        'Installation et maintenance incluses',
        'Formation utilisateur complète'
      ],
      price: 3000000,
      priceDisplay: '4.650.000 Ar'
    },
    {
      id: 'bouteille-gaz-vert',
      name: 'Gaz en Bouteille',
      image: '/images/gas-bottle.jpg',
      description: 'Gaz naturel produit par nos biodigesteurs, écologique et économique',
      features: [
        '100% biogaz naturel',
        'Réduction de 80% des émissions CO²',
        'Compatible tous équipements',
        'Livraison à domicile'
      ],
      price: 50000,
      priceDisplay: '49.000 Ar'
    }
  ]


  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Nos Produits
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre gamme complète de solutions écoresponsables 
            pour votre autonomie énergétique.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <div
              key={index}
              className="card group hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl mb-6">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary">
                  {product.name}
                </h3>
                <p className="text-gray-600">
                  {product.description}
                </p>
                
                <ul className="space-y-2">
                  {product.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex items-center justify-between pt-4">
                  <span className="text-2xl font-bold text-primary">
                    {product.priceDisplay}
                  </span>
                  <OrderDialog
                    product={product}
                    trigger={
                      <button className="btn btn-primary group">
                        Commander
                        <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </button>
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
