import React from 'react'
import { Flag, MapPin } from 'lucide-react'
import Card from '../components/Card'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'

const zones = [
  {
    title: 'Pau & Agglomération',
    description:
      'Pau, Lons, Lescar, Billère, Jurançon, Gan, Bizanos. Enlèvements ultra-rapides et livraisons le jour même.',
    linkText: 'Consulter la page Pau',
    href: '/zones-desservies/pau',
  },
  {
    title: 'Orthez & Bassin de Lacq',
    description:
      'Orthez, Mourenx, Bassin de Lacq, Artix, Salies-de-Béarn. Transport dédié aux PME industrielles et chimiques.',
    linkText: 'Consulter la page Orthez',
    href: '/zones-desservies/orthez',
  },
  {
    title: 'Bayonne & Pays Basque',
    description:
      'Bayonne, Anglet, Biarritz, Saint-Jean-de-Luz, Hendaye. Liaisons quotidiennes directes depuis Pau.',
    linkText: 'Consulter la page Bayonne',
    href: '/zones-desservies/bayonne',
  },
  {
    title: 'Tarbes & Hautes-Pyrénées',
    description: 'Tarbes, Lourdes, Vic-en-Bigorre (65). Axe Pau - Tarbes desservi plusieurs fois par jour.',
    linkText: 'Consulter la page Tarbes',
    href: '/zones-desservies/tarbes',
  },
]

const ZonesDeserviesPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Zones Desservies par FuturExpress</h1>
            <p>Notre ancrage local au cœur des Pyrénées-Atlantiques et notre couverture régionale et nationale.</p>
          </div>
        </div>

        <section>
          <div className="container">
            <h2 className="section-title">Nos secteurs d’intervention prioritaires</h2>
            <p className="section-subtitle">
              Chaque secteur bénéficie de tournées régulières et de disponibilités immédiates pour vos transports de
              palettes et colis.
            </p>

            <div className="cards-grid">
              {zones.map((zone) => (
                <Card
                  key={zone.title}
                  icon={<MapPin size={20} strokeWidth={2} />}
                  title={zone.title}
                  description={zone.description}
                  linkText={zone.linkText}
                  linkHref={zone.href}
                />
              ))}
            </div>

            <div className="info-box" style={{ marginTop: 'var(--space-xl)' }}>
              <h3 style={{ marginBottom: 'var(--space-sm)' }}><Flag size={16} strokeWidth={2} className="mr-1" /> Déplacements Nationaux &amp; Île-de-France</h3>
              <p style={{ color: 'var(--gris-texte)' }}>
                Sur simple réservation, nous organisons vos transports dédiés depuis le Béarn vers Bordeaux, Toulouse,
                Nantes, Lyon et la région parisienne sans rupture de charge.
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default ZonesDeserviesPage
