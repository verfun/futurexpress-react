import React from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'

const engagements = [
  {
    icon: '⏱️',
    title: 'Ponctualité & Respect des délais',
    description:
      'Respect strict des horaires d’enlèvement et de livraison convenus. En cas d’aléa de circulation, vous êtes prévenu en temps réel.',
  },
  {
    icon: '🛡️',
    title: 'Sécurité & Intégrité',
    description:
      'Marchandises sanglées, arrimées et protégées à bord de nos véhicules. Aucune détérioration, aucune perte.',
  },
  {
    icon: '📞',
    title: 'Communication Directe',
    description:
      'Un interlocuteur unique dédié et joignable à tout moment. Pas d’intermédiaire ni de plateforme d’appel impersonnelle.',
  },
  {
    icon: '📋',
    title: 'Preuve de Livraison (POD)',
    description:
      'Émargement systématique du récépissé ou CMR au moment du dépôt, transmis immédiatement sur simple demande.',
  },
]

const stats = [
  { value: '[N]', label: 'Véhicules utilitaires', text: 'Fourgons & caisses avec hayon' },
  { value: '[N]', label: 'Chauffeurs professionnels', text: 'Formés et expérimentés' },
  { value: '100 %', label: 'Conformité Réglementaire', text: 'Assurances & licences légales' },
  { value: '64 / 65', label: 'Départements Cœurs', text: 'Pyrénées-Atlantiques & Hautes-Pyrénées' },
]

const QuiSommesNousPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Qui sommes-nous ?</h1>
            <p>
              Votre partenaire transport de confiance en Béarn et Nouvelle-Aquitaine, engagé à vos côtés pour la
              réussite de vos expéditions.
            </p>
          </div>
        </div>

        <section>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 40, alignItems: 'start' }}>
              <div>
                <h2 style={{ fontSize: '2rem', marginBottom: 20 }}>
                  L’exigence du transport routier léger au service des professionnels
                </h2>
                <p style={{ marginBottom: 16, color: 'var(--gris-texte)' }}>
                  Basée à Pau (64), <strong>FuturExpress</strong> est une entreprise spécialisée dans le transport
                  public routier léger de marchandises avec des véhicules d’un poids total autorisé en charge (PTAC)
                  inférieur ou égal à 3,5 tonnes.
                </p>
                <p style={{ marginBottom: 16, color: 'var(--gris-texte)' }}>
                  Créée pour répondre aux besoins de réactivité et de sécurité des entreprises locales (industriels,
                  commerçants, e-commerçants, BTP, artisans), notre société met à votre disposition une organisation
                  rigoureuse, une flotte récente et du personnel qualifié.
                </p>
                <p style={{ color: 'var(--gris-texte)' }}>
                  [À COMPLÉTER : Histoire de l’entreprise, genèse du projet, parcours des dirigeants...]
                </p>
              </div>
              <div
                style={{
                  background: 'var(--gris-clair)',
                  padding: 32,
                  borderRadius: 'var(--radius)',
                  boxShadow: 'var(--shadow)',
                }}
              >
                <h3 style={{ marginBottom: 16 }}>Statut Légal &amp; Garanties</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 12, listStyle: 'none' }}>
                  <li>
                    ✔️ <strong>Attestation de capacité :</strong> Titulaire de l’attestation de capacité
                    professionnelle au transport routier léger de marchandises (&lt; 3,5t).
                  </li>
                  <li>
                    ✔️ <strong>Registre des Transporteurs :</strong> Société régulièrement inscrite au Registre des
                    Transporteurs de la DREAL Nouvelle-Aquitaine.
                  </li>
                  <li>
                    ✔️ <strong>Assurances Professionnelles :</strong> Couverture Responsabilité Civile Professionnelle
                    + Assurance marchandises transportées (Ad Valorem / Ad Torem).
                  </li>
                  <li>
                    ✔️ <strong>Licences de transport :</strong> Licences intérieures en règle pour chaque véhicule de
                    la flotte.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-light">
          <div className="container">
            <h2 className="section-title">Nos Engagements Qualité B2B</h2>
            <p className="section-subtitle">
              Chaque livraison est traitée avec le plus grand soin et une rigueur absolue.
            </p>

            <div className="cards-grid">
              {engagements.map((item) => (
                <Card key={item.title} icon={item.icon} title={item.title} description={item.description} />
              ))}
            </div>
          </div>
        </section>

        {/* Chiffres clés / Repères */}
        <section>
          <div className="container">
            <h2 className="section-title">Chiffres clés &amp; Moyens</h2>
            <p className="section-subtitle">Une structure dimensionnée pour la réactivité.</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    background: 'var(--gris-clair)',
                    padding: 30,
                    borderRadius: 'var(--radius)',
                    flex: 1,
                    minWidth: 200,
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--bleu-electrique)' }}>{stat.value}</div>
                  <strong>{stat.label}</strong>
                  <p style={{ color: 'var(--gris-texte)', fontSize: '0.9rem' }}>{stat.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          style={{
            background: 'linear-gradient(135deg, var(--bleu-nuit), #0d2a52)',
            color: 'white',
            textAlign: 'center',
            padding: '60px 0',
          }}
        >
          <div className="container">
            <h2>Prêt à expédier vos marchandises avec FuturExpress ?</h2>
            <p style={{ color: '#CED4DA', margin: '16px 0 32px' }}>
              Contactez-nous dès aujourd’hui pour étudier votre besoin de transport.
            </p>
            <Button href="/devis" variant="primary" className="btn-lg">
              Demander une étude tarifaire
            </Button>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default QuiSommesNousPage
