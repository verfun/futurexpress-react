import React from 'react'
import { Building2 } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'
import Button from '../components/Button'

const ServicesDernierKilometrePage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Livraison Dernier Kilomètre</h1>
            <p>
              Distribution détaillée auprès de vos clients finaux dans Pau et son agglomération. Retour de POD
              systématique.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="info-box">
              <strong><Building2 size={16} strokeWidth={2} className="mr-1" /> Zone :</strong> Hyper-centre de Pau et zones d'activités de l'agglomération paloise et du
              Béarn. Distribution fine avec ponctualité exemplaire.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="card">
                <h3>Distribution fine</h3>
                <p>
                  Livraison directe chez vos clients finaux dans Pau et son agglomération, y compris en hyper-centre et
                  dans les zones d'activités difficiles d'accès.
                </p>
              </div>
              <div className="card">
                <h3>Preuve de livraison</h3>
                <p>
                  Émargement systématique du récépissé ou CMR au moment du dépôt, transmis immédiatement sur simple
                  demande pour un suivi complet.
                </p>
              </div>
              <div className="card">
                <h3>Ponctualité</h3>
                <p>
                  Respect strict des horaires de livraison convenus. En cas d'aléa de circulation, vous êtes prévenu en
                  temps réel par notre régulateur.
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
              <Button href="/devis" variant="primary" className="btn-lg">
                Demander un devis dernière kilomètre
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default ServicesDernierKilometrePage
