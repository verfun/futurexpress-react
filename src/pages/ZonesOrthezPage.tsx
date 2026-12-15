import React from 'react'
import { MapPin } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'

const ZonesOrthezPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Transport Dédié à Orthez & Bassin de Lacq</h1>
            <p>
              Transport dédié aux PME industrielles et chimiques du Bassin de Lacq. Orthez, Mourenx, Bassin de Lacq,
              Artix, Salies-de-Béarn.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="info-box">
              <strong><MapPin size={16} strokeWidth={2} className="mr-1" /> Secteur couvert :</strong> Orthez, Mourenx, Bassin de Lacq, Artix, Salies-de-Béarn.
              Liaisons régulières depuis Pau vers le sud des Pyrénées-Atlantiques.
            </div>

            <div className="cards-grid" style={{ marginTop: 'var(--space-xl)' }}>
              <div className="card">
                <h3>Transport industriel dédié</h3>
                <p>
                  Véhicule 100% réservé à votre chargement pour les entreprises du Bassin de Lacq. Aucune sous-traitance,
                  sécurité optimale de bout en bout.
                </p>
              </div>
              <div className="card">
                <h3>Liaisons quotidiennes</h3>
                <p>
                  Tournées régulières entre Pau et Orthez pour vos flux d'approvisionnement et d'expédition récurrents.
                </p>
              </div>
              <div className="card">
                <h3>Marchandises protégées</h3>
                <p>
                  Marchandises sanglées et arrimées à bord de nos véhicules. Couverture RC Professionnelle et assurance
                  marchandises transportées.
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

export default ZonesOrthezPage
