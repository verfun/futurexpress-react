import React from 'react'
import { Hammer, Info, MapPin, Wrench } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'

const fleetRows = [
  {
    type: 'Fourgonnette (Kangoo / Express)',
    volume: '3 à 5 m³',
    charge: '600 à [800] kg',
    dims: '[1,20 x 1,10 x 1,10] m',
    pallets: '1 palette (sur demande)',
    tailLift: 'Non',
  },
  {
    type: 'Fourgon Grand Volume (12-14 m³)',
    volume: '12 à 14 m³',
    charge: '900 à [1200] kg',
    dims: '[3,15 x 1,75 x 1,90] m',
    pallets: '3 - 4 palettes',
    tailLift: 'Sur demande',
  },
  {
    type: 'Caisse Camionnette 20 m³',
    volume: '20 m³',
    charge: '800 à [1000] kg',
    dims: '[4,10 x 1,90 x 2,00] m',
    pallets: '5 à 6 palettes',
    tailLift: 'Oui (750 kg)',
  },
]

const equipment = [
  {
    icon: <Wrench size={20} strokeWidth={2} />,
    title: 'Équipements d’Arrimage',
    description:
      'Chaque véhicule est équipé de rails d’ancrage au plancher et de sangles d’arrimage certifiées, tapis antidérapants et protections de chargement pour éviter tout basculement.',
  },
  {
    icon: <Hammer size={20} strokeWidth={2} />,
    title: 'Manutention à bord',
    description:
      'Camionnette caisse équipée d’un hayon élévateur haute capacité et d’un transpalette manuel à bord pour charger/décharger vos palettes sans quai.',
  },
  {
    icon: <MapPin size={20} strokeWidth={2} />,
    title: 'Traçabilité & Communication',
    description:
      'Chauffeurs joignables en continu et transmission du POD (preuve de livraison) dès le dépôt effectué chez votre destinataire.',
  },
]

const criteria = [
  {
    label: '1. Le poids total :',
    text: 'Si vos marchandises et leur emballage dépassent [800 kg], prévoyez la caisse 20 m³ avec hayon.',
  },
  {
    label: '2. Le nombre de palettes Europe (80x120) :',
    text: 'Au-delà de 4 palettes, la caisse 20 m³ est indispensable.',
  },
  {
    label: '3. Les accès :',
    text: 'En zone piétonne ou centre-ville très contraint, une fourgonnette est souvent plus adaptée.',
  },
  {
    label: '4. La manutention :',
    text: 'Sans quai de chargement chez le destinataire, le véhicule à hayon élévateur est obligatoire.',
  },
]

const VehiculesCapacitesPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Nos Véhicules &amp; Capacités de Transport</h1>
            <p>
              Choisissez le véhicule utilitaire léger parfaitement dimensionné pour le transport de vos palettes,
              colis et pièces techniques.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <h2 className="section-title">Tableau Comparatif de la Flotte</h2>
            <p className="section-subtitle">
              Tous nos véhicules respectent le PTAC inférieur ou égal à 3,5 tonnes et sont éligibles à la circulation
              en centre-ville.
            </p>

            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Type de véhicule</th>
                    <th>Volume utile</th>
                    <th>Charge utile max.</th>
                    <th>Dimensions cellule utile (L x l x H)</th>
                    <th>Nb Palettes Europe</th>
                    <th>Hayon élévateur</th>
                  </tr>
                </thead>
                <tbody>
                  {fleetRows.map((row) => (
                    <tr key={row.type}>
                      <td>
                        <strong>{row.type}</strong>
                      </td>
                      <td>{row.volume}</td>
                      <td>{row.charge}</td>
                      <td>{row.dims}</td>
                      <td>{row.pallets}</td>
                      <td>{row.tailLift}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="info-box">
              <strong><Info size={16} strokeWidth={2} className="mr-1" /> Information :</strong> Les caractéristiques techniques ci-dessus sont indicatives et doivent
              être confirmées par notre régulateur selon la nature exacte de vos marchandises (dimensions
              inhabituelles, centre de gravité, fragile...).
            </div>

            <div className="cards-grid" style={{ marginTop: 'var(--space-xl)' }}>
              {equipment.map((item) => (
                <Card key={item.title} icon={item.icon} title={item.title} description={item.description} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-light">
          <div className="container">
            <h2 className="section-title">Comment choisir le bon véhicule ?</h2>
            <div style={{ maxWidth: 800, margin: '0 auto' }}>
              <p style={{ marginBottom: 'var(--space-sm)', color: 'var(--gris-texte)' }}>
                Plusieurs critères déterminent le véhicule approprié pour votre transport :
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', listStyle: 'none' }}>
                {criteria.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong> {item.text}
                  </li>
                ))}
              </ul>
              <div style={{ textAlign: 'center', marginTop: 'var(--space-xl)' }}>
                <Button href="/devis" variant="primary">
                  Estimez votre besoin avec un devis gratuit
                </Button>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default VehiculesCapacitesPage
