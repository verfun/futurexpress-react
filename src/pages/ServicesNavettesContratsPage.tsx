import React from 'react'
import { RefreshCw } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'
import Button from '../components/Button'

const ServicesNavettesContratsPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Navettes & Tournées Récurrentes</h1>
            <p>
              Mise en place de lignes régulières et liaisons programmées pour vos flux inter-sites, approvisionnements
              ou expéditions récurrentes.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="info-box">
              <strong><RefreshCw size={16} strokeWidth={2} className="mr-1" /> Récurrence :</strong> Lignes régulières et tournées planifiées pour industriels et
              distributeurs. Mise à disposition hebdomadaire selon vos besoins.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="card">
                <h3>Lignes régulières</h3>
                <p>
                  Mise en place de lignes fixes entre vos sites pour vos flux inter-sites récurrents, avec des
                  horaires adaptés à votre activité.
                </p>
              </div>
              <div className="card">
                <h3>Tournées planifiées</h3>
                <p>
                  Tournées hebdomadaires ou journalières pour vos approvisionnements et expéditions récurrentes, avec
                  un suivi constant de la régulation.
                </p>
              </div>
              <div className="card">
                <h3>Contrats adaptés</h3>
                <p>
                  Mise à disposition de véhicules avec chauffeur selon un contrat adapté à votre volume et à votre
                  fréquence d'expédition.
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
              <Button href="/devis" variant="primary" className="btn-lg">
                Demander un contrat de navette
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default ServicesNavettesContratsPage
