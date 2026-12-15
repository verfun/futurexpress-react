import React from 'react'
import { MapPin } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'

const ZonesTarbesPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Transport à Tarbes & Hautes-Pyrénées</h1>
            <p>
              Axe Pau - Tarbes desservi plusieurs fois par jour. Tarbes, Lourdes, Vic-en-Bigorre (65). Transports
              dédiés et navettes récurrentes vers les Hautes-Pyrénées.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="info-box">
              <strong><MapPin size={16} strokeWidth={2} className="mr-1" /> Secteur couvert :</strong> Tarbes, Lourdes, Vic-en-Bigorre et le département des
              Hautes-Pyrénées (65). Axe Pau - Tarbes avec plusieurs départs par jour.
            </div>

            <div className="cards-grid" style={{ marginTop: 'var(--space-xl)' }}>
              <div className="card">
                <h3>Axe Pau - Tarbes régulier</h3>
                <p>
                  Plusieurs départs par jour depuis Pau vers Tarbes pour vos expéditions planifiées et vos flux
                  récurrents entre les deux bassins économiques.
                </p>
              </div>
              <div className="card">
                <h3>Transport dédié</h3>
                <p>
                  Véhicule 100% réservé à votre chargement pour les entreprises des Hautes-Pyrénées. Zéro rupture, zéro
                  consolidation, sécurité maximale.
                </p>
              </div>
              <div className="card">
                <h3>Couverture départementale</h3>
                <p>
                  Nous desservons l'ensemble du département 65, y compris les zones rurales et les communes de
                  moyenne montagne, pour vos livraisons de proximité.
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

export default ZonesTarbesPage
