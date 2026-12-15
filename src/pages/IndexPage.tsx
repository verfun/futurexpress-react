import React from 'react'
import { Building2, Flag, FileText, Lock, MapPin, Package, RefreshCw, Truck, Zap } from 'lucide-react'
import Hero from '../components/Hero'
import Card from '../components/Card'
import Button from '../components/Button'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'

const reassurance = [
  { id: 'attestation', title: <><FileText size={14} strokeWidth={2} className="mr-1" /> Attestation de Capacité</>, text: 'Transporteur inscrit au registre officiel' },
  { id: 'assurances', title: <><Lock size={14} strokeWidth={2} className="mr-1" /> Marchandises Assurées</>, text: 'Couverture RC Professionnelle complet' },
  { id: 'devis-rapide', title: <><Zap size={14} strokeWidth={2} className="mr-1" /> Devis Rapide</>, text: 'Réponse sous [Délai à préciser, ex: 30 min]' },
  { id: 'vehicules', title: <><Truck size={14} strokeWidth={2} className="mr-1" /> Véhicules Récents</>, text: "Capacité jusqu'à 3,5t avec hayon" },
]

const services = [
  {
    icon: <Zap size={20} strokeWidth={2} />,
    title: 'Transport Express & Coursier',
    description:
      'Enlèvement immédiat et livraison directe sans rupture de charge pour vos marchandises urgentes sur Pau et toute la région.',
    href: '/services/livraison-express',
  },
  {
    icon: <Package size={20} strokeWidth={2} />,
    title: 'Transport de Palettes',
    description:
      'Acheminement sécurisé de vos palettes et pièces volumineuses. Véhicules adaptés équipés de hayons élévateurs et transpalettes.',
    href: '/services/transport-palettes',
  },
  {
    icon: <Truck size={20} strokeWidth={2} />,
    title: 'Messagerie & Transport Dédié',
    description:
      'Un véhicule 100% réservé à votre chargement. Aucune sous-traitance ni détour, sécurité optimale garantie de bout en bout.',
    href: '/services/transport-dedie',
  },
  {
    icon: <Building2 size={20} strokeWidth={2} />,
    title: 'Dernier Kilomètre',
    description:
      "Distribution fine en hyper-centre et zones d'activités sur l'agglomération paloise et le Béarn avec ponctualité exemplaire.",
    href: '/services/dernier-kilometre',
  },
  {
    icon: <RefreshCw size={20} strokeWidth={2} />,
    title: 'Navettes & Tournées Récurrentes',
    description:
      'Mise en place de lignes régulières et liaisons programmées pour vos flux inter-sites, approvisionnements ou expéditions récurrentes.',
    href: '/services/navettes-contrats',
  },
]

const steps = [
  {
    number: '1',
    title: 'Demande de devis',
    text: 'Remplissez notre formulaire ou contactez notre régulateur par téléphone avec les détails de votre chargement.',
  },
  {
    number: '2',
    title: 'Validation & Devis',
    text: 'Vous recevez une proposition tarifaire transparente adaptée au volume, poids et distance d’acheminement.',
  },
  {
    number: '3',
    title: 'Enlèvement sur site',
    text: 'Un chauffeur professionnel prend en charge vos palettes ou colis à l’adresse et l’heure convenues.',
  },
  {
    number: '4',
    title: 'Livraison sécurisée',
    text: 'Acheminement direct à destination avec confirmation de livraison et émargement de preuve de dépôt (CMR/Récépissé).',
  },
]

const fleet = [
  {
    icon: <Truck size={20} strokeWidth={2} />,
    title: 'Fourgonnette 3-5 m³',
    charge: 'jusqu’à [700] kg',
    text: 'Idéal pour colis, plis urgents et petits volumes industriels.',
  },
  {
    icon: <Truck size={20} strokeWidth={2} />,
    title: 'Fourgon Grand Volume 12-14 m³',
    charge: 'jusqu’à [1200] kg',
    text: 'Parfait pour 3 à 4 palettes europe ou marchandise encombrante.',
  },
  {
    icon: <Truck size={20} strokeWidth={2} />,
    title: 'Caisse 20 m³ avec Hayon',
    charge: 'jusqu’à [1000] kg',
    text: 'Équipé d’un hayon élévateur et transpalette à bord pour palettes lourdes.',
  },
]

const zones = [
  {
    id: 'pau',
    title: <><MapPin size={14} strokeWidth={2} className="mr-1" /> Pau & Agglomération</>,
    text: 'Pau, Lons, Lescar, Billère, Jurançon, Gan, Bizanos. Enlèvement sous [délai].',
  },
  {
    id: 'bearn-soule',
    title: <><MapPin size={14} strokeWidth={2} className="mr-1" /> Béarn & Soule</>,
    text: 'Orthez, Oloron-Sainte-Marie, Mourenx, Lacq, Salies-de-Béarn.',
  },
  {
    id: 'pays-basque-bigorre',
    title: <><MapPin size={14} strokeWidth={2} className="mr-1" /> Pays Basque & Bigorre</>,
    text: 'Bayonne, Anglet, Biarritz, Tarbes, Lourdes, Dax, Mont-de-Marsan.',
  },
  {
    id: 'axes-nationaux',
    title: <><Flag size={14} strokeWidth={2} className="mr-1" /> Axes Régionaux & Nationaux</>,
    text: 'Bordeaux, Toulouse, Île-de-France, liaisons régulières et transports dédiés.',
  },
]

const IndexPage: React.FC = () => {
  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <Hero
          title={
            <>
              Votre transporteur express de marchandises à <span>Pau et en Nouvelle-Aquitaine</span>
            </>
          }
          subtitle="Spécialiste du transport public routier léger de marchandises. Nous acheminons vos colis, palettes et chargements urgents avec réactivité, soin et traçabilité au départ de Pau vers la région et toute la France."
        />

        {/* Réassurance Bar */}
        <section className="bg-light" style={{ padding: 'var(--section-padding)', borderBottom: '1px solid var(--gris-bordure)' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 'var(--space-md)', textAlign: 'center' }}>
              {reassurance.map((item) => (
                <div key={item.id}>
                  <strong>{item.title}</strong>
                  <br />
                  <small style={{ color: 'var(--gris-texte)' }}>{item.text}</small>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section>
          <div className="container">
            <h2 className="section-title">Nos Solutions de Transport pour les Professionnels</h2>
            <p className="section-subtitle">
              Du colis urgent à la palette dédiée, nous répondons aux exigences logistiques des entreprises, artisans,
              e-commerçants et industriels.
            </p>

            <div className="cards-grid">
              {services.map((service) => (
                <Card
                  key={service.title}
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  linkText="En savoir plus"
                  linkHref={service.href}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Processus de commande */}
        <section className="bg-light">
          <div className="container">
            <h2 className="section-title">Comment commander votre transport ?</h2>
            <p className="section-subtitle">Un parcours simple en 4 étapes pour l’expédition de vos marchandises.</p>

            <div className="process-steps">
              {steps.map((step) => (
                <div className="step" key={step.number}>
                  <div className="step-number">{step.number}</div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Flotte Aperçu */}
        <section>
          <div className="container">
            <h2 className="section-title">Une flotte moderne et équipée pour vos marchandises</h2>
            <p className="section-subtitle">
              Des utilitaires légers (&lt; 3,5 tonnes) entretenus et aménagés pour sécuriser tout type de cargaison.
            </p>

            <div className="cards-grid">
              {fleet.map((vehicle) => (
                <div className="card" style={{ textAlign: 'center' }} key={vehicle.title}>
                  <div style={{ fontSize: 'var(--font-size-7xl)', marginBottom: 'var(--space-sm)' }}>{vehicle.icon}</div>
                  <h3>{vehicle.title}</h3>
                  <p style={{ marginBottom: 'var(--space-md)' }}>
                    <strong>Charge utile :</strong> {vehicle.charge}
                    <br />
                    {vehicle.text}
                  </p>
                  <a href="/vehicules-capacites" className="btn btn-dark" style={{ width: '100%' }}>
                    Voir les capacités
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Zone géographique */}
        <section className="bg-light">
          <div className="container">
            <h2 className="section-title">Ancrage Local à Pau &amp; Rayonnement Régional</h2>
            <p className="section-subtitle">
              Basés au cœur des Pyrénées-Atlantiques, nous assurons des liaisons directes vers toute la
              Nouvelle-Aquitaine et le territoire national.
            </p>

            <div style={{ background: 'white', padding: 'var(--space-xl)', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--space-md)' }}>
                {zones.map((zone) => (
                  <div key={zone.id}>
                    <h4 style={{ color: 'var(--bleu-electrique)', marginBottom: 'var(--space-sm)' }}>{zone.title}</h4>
                    <p style={{ color: 'var(--gris-texte)' }}>{zone.text}</p>
                  </div>
                ))}
              </div>
              <div style={{ textAlign: 'center', marginTop: 'var(--space-lg)' }}>
                <Button href="/zones-desservies" variant="primary">
                  Découvrir toutes nos zones d’intervention
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Avis clients B2B */}
        <section>
          <div className="container">
            <h2 className="section-title">Ce que disent nos clients professionnels</h2>
            <p className="section-subtitle">
              La satisfaction de nos partenaires B2B est notre priorité absolue au quotidien.
            </p>

            <div className="cards-grid">
              <Card
                rating="★★★★★"
                description="FuturExpress a fait preuve d’une réactivité remarquable pour nos livraisons express de palettes depuis Pau vers Bordeaux. Chauffeur très professionnel, arrivée dans les temps et suivi impeccable. Nous recommandons vivement."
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
                description="Gestion de nos tournées quotidiennes vers le Pays Basque. Des chauffeurs connaissant parfaitement les routes, ponctualité exemplaire et marchandises livrées en parfait état. Notre chaîne logistique n’en est que plus fluide."
                author="Marc T."
                authorRole="Gestionnaire approvisionnement, E-commerce"
              />
            </div>
          </div>
        </section>

        {/* CTA Final Banner */}
        <section
          style={{
            background: 'linear-gradient(135deg, var(--bleu-nuit), #0d2a52)',
            color: 'white',
            textAlign: 'center',
            padding: 'var(--section-padding)',
          }}
        >
          <div className="container">
            <h2 style={{ fontSize: 'var(--font-size-4xl)', marginBottom: 'var(--space-md)' }}>Un besoin de transport immédiat ou régulier ?</h2>
            <p style={{ color: '#CED4DA', maxWidth: 600, margin: '0 auto var(--space-xl)', fontSize: 'var(--font-size-lg)' }}>
              Obtenez une cotation sur-mesure pour l’acheminement de vos colis et palettes en quelques clics.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
              <Button href="/devis" variant="primary" className="btn-lg">
                Demander votre devis express
              </Button>
              <Button href="tel:0616633390" variant="outline" className="btn-lg">
                Contacter le 06 16 63 33 90
              </Button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default IndexPage
