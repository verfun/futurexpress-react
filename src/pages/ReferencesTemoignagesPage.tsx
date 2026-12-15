import React from 'react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'
import Card from '../components/Card'

const ReferencesTemoignagesPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <section className="bg-light">
          <div className="container">
            <div style={{ maxWidth: 800, margin: '0 auto' }}>
              <h2 style={{ marginTop: 0, color: 'var(--bleu-nuit)' }}>Avis Clients & Références B2B</h2>
              <p style={{ color: 'var(--gris-texte)', marginBottom: 'var(--space-xl)', fontSize: 'var(--font-size-lg)' }}>
                La satisfaction de nos partenaires est notre priorité. Découvrez leurs retours d'expérience.
              </p>

              <div className="cards-grid">
                <Card
                  rating="★★★★★"
                  description="FuturExpress a fait preuve d'une réactivité remarquable pour nos livraisons express de palettes depuis Pau vers Bordeaux. Chauffeur très professionnel, arrivée dans les temps et suivi impeccable. Nous recommandons vivement."
                  author="Jean-Marc D."
                  authorRole="Directeur Logistique, Industrie Alimentaire"
                />
                <Card
                  rating="★★★★★"
                  description="Transport dédié pour nos chantiers BTP. Pas de rupture de charge, véhicule équipé hayon élévateur comme convenu, documents CMR toujours complets. Un partenaire fiable pour nos opérations hebdomadaires."
                  author="Sophie L."
                  authorRole="Chef de projet, BTP"
                />
                <Card
                  rating="★★★★★"
                  description="Gestion de nos tournées quotidiennes vers le Pays Basque. Des chauffeurs connaissant parfaitement les routes, ponctualité exemplaire et marchandises livrées en parfait état. Notre chaîne logistique n'en est que plus fluide."
                  author="Marc T."
                  authorRole="Gestionnaire approvisionnement, E-commerce"
                />
              </div>

              <div style={{ marginTop: 'var(--space-3xl)', paddingTop: 'var(--space-xl)', borderTop: '1px solid var(--gris-bordure)' }}>
                <p style={{ color: 'var(--gris-texte)', fontSize: 'var(--font-size-sm)' }}>
                  Vous aussi, témoignez de votre expérience avec FuturExpress. Contactez-nous pour partager votre avis ou devenir l'un de nos référents B2B.
                </p>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  )
}

export default ReferencesTemoignagesPage