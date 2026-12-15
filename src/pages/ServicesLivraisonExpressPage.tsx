import React from 'react'
import { Zap } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'
import Button from '../components/Button'

const ServicesLivraisonExpressPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Transport Express & Coursier</h1>
            <p>
              Pour vos plis, pièces détachées et marchandises sensibles au temps. Enlèvement immédiat et livraison
              directe sans rupture de charge.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="info-box">
              <strong><Zap size={16} strokeWidth={2} className="mr-1" /> Délai :</strong> Réponse sous 30 minutes aux horaires ouvrés. Enlèvement immédiat et livraison
              directe pour vos envois urgents sur Pau et toute la région.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="card">
                <h3>Enlèvement immédiat</h3>
                <p>
                  Notre régulateur prend en charge votre demande dès réception. Un chauffeur se déplace sur votre site
                  pour l'enlèvement de vos marchandises urgentes.
                </p>
              </div>
              <div className="card">
                <h3>Livraison directe</h3>
                <p>
                  Aucune rupture de charge ni détour : votre colis est transporté directement de l'adresse d'enlèvement à
                  l'adresse de livraison, en toute sécurité.
                </p>
              </div>
              <div className="card">
                <h3>Suivi et traçabilité</h3>
                <p>
                  Chauffeur joignable en continu et transmission du POD (preuve de livraison) dès le dépôt effectué chez
                  votre destinataire.
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
              <Button href="/devis" variant="primary" className="btn-lg">
                Demander un devis express
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default ServicesLivraisonExpressPage
