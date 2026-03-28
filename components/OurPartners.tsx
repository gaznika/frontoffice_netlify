'use client'
import {} from 'lucide-react'

export default function OurPartners() {
  const partners = [
    { name: 'AWS', logo: '/images/aws.png' },
    { name: 'EY', logo: '/images/EY.png' },
    { name: 'META', logo: '/images/meta.png' },
    { name: 'Orange', logo: '/images/orange.png' }
  ]

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Nos Partenaires
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des alliances stratégiques avec des leaders de l'innovation 
            pour accélérer la transition vers un avenir durable.
          </p>
        </div>

        {/* Partners Scrolling Logos */}
        <div className="relative w-full overflow-hidden">
          <div className="flex animate-scroll">
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-12 flex items-center justify-center"
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-20 w-auto object-contain transition-transform hover:scale-110"
                />
              </div>
            ))}
          </div>
        </div>


      </div>

      {/* Animation CSS */}
      <style jsx>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          display: flex;
          width: max-content;
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </section>
  )
}
