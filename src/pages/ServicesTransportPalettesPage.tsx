import React from 'react'
import { Package } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'
import Button from '../components/Button'

const ServicesTransportPalettesPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Transport de Palettes</h1>
            <p>
              Palettes Europe, industrielles ou hors gabarit. Véhicules équipés de hayons élévateurs et transpalettes à
              bord pour une manutention complète.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div className="info-box">
              <strong><Package size={16} strokeWidth={2} className="mr-1" /> Capacité :</strong> Véhicules adaptés pour le transport de 1 à 6 palettes Europe (80x120)
              selon le gabarit de votre marchandise.
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-xl)' }}>
              <div className="card">
                <h3>Hayon élévateur</h3>
                <p>
                  Nos véhicules sont équipés de hayons élévateurs haute capacité pour charger et décharger vos palettes
                  sans quai de chargement.
                </p>
              </div>
              <div className="card">
                <h3>Transpalette à bord</h3>
                <p>
                  Transpalette manuel disponible à bord du véhicule pour déplacer vos palettes à l'intérieur des
                  locaux de destination.
                </p>
              </div>
              <div className="card">
                <h3>Sécurisation des charges</h3>
                <p>
                  Rails d'ancrage au plancher et sangles d'arrimage certifiées pour éviter tout basculement de vos
                  marchandises pendant le transport.
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
              <Button href="/devis" variant="primary" className="btn-lg">
                Demander un devis pour palette
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default ServicesTransportPalettesPage
