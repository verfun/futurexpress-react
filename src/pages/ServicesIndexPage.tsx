import React from 'react'
import { Building2, Package, RefreshCw, Truck, Zap } from 'lucide-react'
import Card from '../components/Card'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'

const services = [
  {
    icon: <Zap size={20} strokeWidth={2} />,
    title: 'Transport Express & Coursier',
    description:
      'Pour vos plis, pièces détachées et marchandises sensibles au temps. Enlèvement immédiat et livraison directe.',
    href: '/services/livraison-express',
  },
  {
    icon: <Package size={20} strokeWidth={2} />,
    title: 'Transport de Palettes',
    description:
      'Palettes Europe, industrielles ou hors gabarit. Véhicules hayon + transpalette à bord pour une manutention complète.',
    href: '/services/transport-palettes',
  },
  {
    icon: <Truck size={20} strokeWidth={2} />,
    title: 'Messagerie & Transport Dédié',
    description:
      'Le véhicule et le chauffeur sont 100% dédiés à votre chargement. Zéro rupture, zéro consolidation, sécurité maximale.',
    href: '/services/transport-dedie',
  },
  {
    icon: <Building2 size={20} strokeWidth={2} />,
    title: 'Livraison Dernier Kilomètre',
    description:
      'Distribution détaillée auprès de vos clients finaux dans Pau et son agglomération. Retour de POD systématique.',
    href: '/services/dernier-kilometre',
  },
  {
    icon: <RefreshCw size={20} strokeWidth={2} />,
    title: 'Navettes & Contrats Récurrents',
    description:
      'Flux réguliers inter-sites, tournées planifiées et mise à disposition hebdomadaire pour industriels et distributeurs.',
    href: '/services/navettes-contrats',
  },
]

const ServicesIndexPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Nos Services de Transport</h1>
            <p>
              Une gamme complète de solutions logistiques adaptées aux professionnels du Béarn, du Pays Basque et de
              Nouvelle-Aquitaine.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="cards-grid">
              {services.map((service) => (
                <Card
                  key={service.title}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  linkText="Découvrir"
                  linkHref={service.href}
                />
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default ServicesIndexPage
