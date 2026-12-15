import React from 'react'
import { MapPin } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'

const ZonesBayonnePage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Transport Quotidien à Bayonne & Pays Basque</h1>
            <p>
              Liaisons quotidiennes directes depuis Pau vers Bayonne, Anglet, Biarritz, Saint-Jean-de-Luz et Hendaye.
              Couverture complète du Pays Basque.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="info-box">
              <strong><MapPin size={16} strokeWidth={2} className="mr-1" /> Secteur couvert :</strong> Bayonne, Anglet, Biarritz, Saint-Jean-de-Luz, Hendaye.
              Départs quotidiens depuis notre base de Pau.
            </div>

            <div className="cards-grid" style={{ marginTop: 'var(--space-xl)' }}>
              <div className="card">
                <h3>Liaisons quotidiennes directes</h3>
                <p>
                  Nous organisons des tournées régulières entre Pau et le Pays Basque pour garantir la disponibilité de
                  vos marchandises sur les principaux axes côtiers.
                </p>
              </div>
              <div className="card">
                <h3>Distribution finale</h3>
                <p>
                  Distribution fine auprès de vos clients finaux sur toute la côte basque, avec preuve de livraison
                  (POD/CMR) transmise dès le dépôt effectué.
                </p>
              </div>
              <div className="card">
                <h3>Véhicules équipés</h3>
                <p>
                  Véhicules avec hayon élévateur pour faciliter le chargement et le déchargement de vos palettes dans les
                  zones d'activités du Pays Basque.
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

export default ZonesBayonnePage
