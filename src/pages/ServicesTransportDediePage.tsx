import React from 'react'
import { Truck } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'
import Button from '../components/Button'

const ServicesTransportDediePage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Messagerie & Transport Dédié</h1>
            <p>
              Le véhicule et le chauffeur sont 100% dédiés à votre chargement. Zéro rupture, zéro consolidation,
              sécurité maximale de bout en bout.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="info-box">
              <strong><Truck size={16} strokeWidth={2} className="mr-1" /> Exclusivité :</strong> Un véhicule 100% réservé à votre chargement. Aucune sous-traitance ni
                              détour, sécurité optimale garantie de bout en bout.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="card">
                <h3>Véhicule dédié</h3>
                <p>
                  Votre chargement est le seul à bord du véhicule. Aucun mélange avec d'autres marchandises, aucun
                  arrêt intermédiaire.
                </p>
              </div>
              <div className="card">
                <h3>Itinéraire direct</h3>
                <p>
                  Le chauffeur se rend directement de l'adresse d'enlèvement à l'adresse de livraison, sans détour ni
                  consolidation avec d'autres expéditions.
                </p>
              </div>
              <div className="card">
                <h3>Interlocuteur unique</h3>
                <p>
                  Un régulateur dédié suit votre transport du départ à l'arrivée et vous tient informé en temps réel de
                  l'avancement de la livraison.
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
              <Button href="/devis" variant="primary" className="btn-lg">
                Demander un transport dédié
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default ServicesTransportDediePage
