import React from 'react'
import { MapPin } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'

const ZonesPauPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Transport Express à Pau & Agglomération</h1>
            <p>
              Enlèvements ultra-rapides et livraisons le jour même sur Pau, Lons, Lescar, Billère, Jurançon, Gan et
              Bizanos. Votre transporteur local de confiance au cœur des Pyrénées-Atlantiques.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="info-box">
              <strong><MapPin size={16} strokeWidth={2} className="mr-1" /> Secteur couvert :</strong> Pau centre, Lons, Lescar, Billère, Jurançon, Gan, Bizanos.
              Interventions depuis notre dépôt basé à Pau (64000).
            </div>

            <div className="cards-grid" style={{ marginTop: 'var(--space-xl)' }}>
              <div className="card">
                <h3>Enlèvement sous délai garanti</h3>
                <p>
                  Chauffeur professionnel disponible pour l'enlèvement de vos colis et palettes dans l'agglomération
                  paloise, avec prise en charge rapide selon vos contraintes horaires.
                </p>
              </div>
              <div className="card">
                <h3>Livraison le jour même</h3>
                <p>
                  Nous assurons la distribution de vos marchandises urgentes sur toute l'agglomération de Pau et les
                  communes limitrophes, sans rupture de charge.
                </p>
              </div>
              <div className="card">
                <h3>Véhicules adaptés</h3>
                <p>
                  Fourgonnettes et fourgons grand volume pour circuler aisément en centre-ville de Pau et accéder aux
                  zones d'activités et aux quais de chargement.
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
              <a href="/zones-desservies" className="btn btn-primary">
                Retour vers toutes nos zones d'intervention
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default ZonesPauPage
