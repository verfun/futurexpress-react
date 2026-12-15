import React from 'react'
import { AlertTriangle, CheckCircle2, Mail } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import { useWeb3Form } from '../hooks/useWeb3Form'

const DevisPage: React.FC = () => {
  const FORM_NAME = 'Devis'
  const { status, errorMessage, handleSubmit } = useWeb3Form({
    subject: 'Nouvelle demande de devis',
    fromName: 'FuturExpress — Devis',
  })
  const sent = status === 'sent'
  const sending = status === 'sending'

  return (
    <>
      <Header />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Demande de Devis Express</h1>
            <p>
              Réponse de notre régulateur sous [30 minutes / délai à préciser] aux horaires ouvrés. Sans engagement.
            </p>
          </div>
        </div>

        <section className="bg-light">
          <div className="container" style={{ maxWidth: 800 }}>
            <div className="info-box success">
              <strong><Mail size={16} strokeWidth={2} className="mr-1" /> Alternative rapide :</strong> Vous pouvez aussi nous joindre directement au{' '}
              <a href="tel:0616633390">
                <strong>06 16 63 33 90</strong>
              </a>{' '}
              du lundi au vendredi de [8h à 18h - à compléter] pour une estimation immédiate.
            </div>

            {sent ? (
              <div className="form-section" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 'var(--font-size-7xl)', marginBottom: 'var(--space-md)' }}><CheckCircle2 size={40} strokeWidth={2} /></div>
                <h2>Merci ! Votre demande a bien été envoyée.</h2>
                <p style={{ color: 'var(--gris-texte)', margin: '16px 0' }}>
                  Un membre de notre équipe reviendra vers vous très rapidement aux coordonnées fournies.
                </p>
                <a href="/" className="btn btn-primary">
                  Retour à l’accueil
                </a>
              </div>
            ) : (
              <form id="quoteForm" className="form-section" name={FORM_NAME} onSubmit={handleSubmit}>
                {/* Honeypot anti-spam Web3Forms (ne pas remplir) */}
                <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
                {status === 'error' && (
                  <div className="info-box error" role="alert" aria-live="polite">
                    <strong><AlertTriangle size={16} strokeWidth={2} className="mr-1" /> Erreur d’envoi :</strong> {errorMessage}
                  </div>
                )}
                {/* Étape 1 */}
                <h3>
                  <span className="step-badge">1</span> Nature de la marchandise
                </h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="type-transport">
                      Type de transport <span className="required">*</span>
                    </label>
                    <select id="type-transport" className="form-control" name="type_transport" required>
                      <option value="">-- Sélectionnez --</option>
                      <option value="express">Transport Express (urgent)</option>
                      <option value="palettes">Transport de Palettes</option>
                      <option value="colis">Messagerie / Colis</option>
                      <option value="dedie">Transport Dédié / Sur-mesure</option>
                      <option value="dernier_km">Dernier Kilomètre</option>
                      <option value="navette">Navette Récurrente / Contrat</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="nature">
                      Nature de la marchandise <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="nature"
                      className="form-control"
                      name="nature"
                      placeholder="Ex: Pièces mécaniques, mobiliers, électronique..."
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="quantite">
                      Nombre de colis / palettes <span className="required">*</span>
                    </label>
                    <input
                      type="number"
                      id="quantite"
                      className="form-control"
                      name="quantite"
                      min="1"
                      placeholder="Ex: 2"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="poids">
                      Poids total estimé (kg) <span className="required">*</span>
                    </label>
                    <input
                      type="number"
                      id="poids"
                      className="form-control"
                      name="poids"
                      min="1"
                      step="0.1"
                      placeholder="Ex: 350"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="dimensions">Dimensions (L x l x H en cm) - facultatif</label>
                    <input
                      type="text"
                      id="dimensions"
                      className="form-control"
                      name="dimensions"
                      placeholder="Ex: 120 x 80 x 100"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="manutention">Besoin de manutention / hayon ?</label>
                    <select id="manutention" className="form-control" name="manutention">
                      <option value="non">Non, enlèvement simple</option>
                      <option value="hayon">Oui, hayon élévateur requis</option>
                      <option value="transpalette">Oui, transpalette à bord souhaité</option>
                      <option value="ne_sais_pas">À définir avec vous</option>
                    </select>
                  </div>
                </div>

                {/* Étape 2 */}
                <h3 style={{ marginTop: 'var(--space-lg)' }}>
                  <span className="step-badge">2</span> Adresses &amp; Délais
                </h3>
                <div className="form-group">
                  <label htmlFor="adresse-chargement">
                    Adresse de chargement (Enlèvement) <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="adresse-chargement"
                    className="form-control"
                    name="adresse_chargement"
                    placeholder="Raison sociale, rue, code postal, ville"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="adresse-livraison">
                    Adresse de livraison (Destination) <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="adresse-livraison"
                    className="form-control"
                    name="adresse_livraison"
                    placeholder="Raison sociale, rue, code postal, ville"
                    required
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="date">
                      Date souhaitée <span className="required">*</span>
                    </label>
                    <input type="date" id="date" className="form-control" name="date" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="creneau">Créneau horaire préféré</label>
                    <select id="creneau" className="form-control" name="creneau">
                      <option value="matin">Matin (8h - 12h)</option>
                      <option value="apres_midi">Après-midi (13h - 17h)</option>
                      <option value="flexible">Je suis flexible</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="urgence">Degré d’urgence</label>
                  <select id="urgence" className="form-control" name="urgence">
                    <option value="standard">Standard (délai normal)</option>
                    <option value="rapide">Rapide (dans les 24h)</option>
                    <option value="urgent">Urgent (aujourd’hui même)</option>
                  </select>
                </div>

                {/* Étape 3 */}
                <h3 style={{ marginTop: 'var(--space-lg)' }}>
                  <span className="step-badge">3</span> Vos Coordonnées
                </h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="societe">
                      Société <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="societe"
                      className="form-control"
                      name="societe"
                      placeholder="Nom de votre entreprise"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-nom">
                      Nom &amp; Prénom (Contact) <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-nom"
                      className="form-control"
                      name="contact_nom"
                      placeholder="Votre nom"
                      required
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">
                      Email professionnel <span className="required">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="form-control"
                      name="email"
                      placeholder="contact@entreprise.fr"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="telephone">
                      Téléphone <span className="required">*</span>
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      className="form-control"
                      name="telephone"
                      placeholder="06 XX XX XX XX"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Précisions supplémentaires</label>
                  <textarea
                    id="message"
                    className="form-control"
                    name="message"
                    rows={4}
                    placeholder="Accès difficile, rendez-vous obligatoire, code d’accès portail..."
                  />
                </div>

                <div className="form-group" style={{ marginTop: 'var(--space-md)' }}>
                  <label style={{ display: 'flex', gap: 'var(--space-xs)', alignItems: 'flex-start', fontWeight: 'normal' }}>
                    <input type="checkbox" required name="rgpd" style={{ marginTop: 'var(--space-xs)' }} />
                    <span>
                      En soumettant ce formulaire, j’accepte que mes données soient utilisées uniquement pour traiter
                      ma demande de devis conformément à la{' '}
                      <a
                        href="/politique-confidentialite"
                        style={{ color: 'var(--bleu-electrique)', textDecoration: 'underline' }}
                      >
                        politique de confidentialité
                      </a>
                      . <span className="required">*</span>
                    </span>
                  </label>
                </div>

                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={sending}>
                  {sending ? 'Envoi en cours…' : <><Mail size={16} strokeWidth={2} className="mr-1" /> Envoyer ma demande de devis gratuit</>}
                </button>
                <p style={{ textAlign: 'center', marginTop: 'var(--space-md)', fontSize: '0.9rem', color: 'var(--gris-texte)' }}>
                  Aucun spam. Réponse uniquement sur votre demande.
                </p>
              </form>
            )}
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default DevisPage
