import React from 'react'
import { AlertTriangle, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import Footer from '../components/Footer'
import Header from '../components/Header'
import FloatingCta from '../components/FloatingCta'
import { useWeb3Form } from '../hooks/useWeb3Form'

const ContactPage: React.FC = () => {
  const FORM_NAME = 'Contact'
  const { status, errorMessage, handleSubmit } = useWeb3Form({
    subject: 'Nouveau message depuis la page Contact',
    fromName: 'FuturExpress — Contact',
  })
  const sent = status === 'sent'
  const sending = status === 'sending'

  return (
    <>
      <Header />
      <FloatingCta />
      <main>
        <div className="page-header">
          <div className="container">
            <h1>Contactez-nous</h1>
            <p>
              Un besoin logistique ? Une question sur un transport en cours ? Notre équipe basée à Pau vous répond
              rapidement.
            </p>
          </div>
        </div>

        <section className="bg-light">
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-2xl)', alignItems: 'start' }}>
              {/* Coordonnées */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
                <div className="card">
                  <div className="card-icon"><Phone size={20} strokeWidth={2} /></div>
                  <h3>Téléphone (régulation)</h3>
                  <p style={{ marginBottom: 'var(--space-sm)' }}>
                    <a href="tel:0616633390" style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 700, color: 'var(--bleu-electrique)' }}>
                      06 16 63 33 90
                    </a>
                  </p>
                  <p style={{ marginBottom: 'var(--space-md)' }}>
                    Du lundi au vendredi
                    <br />
                    <strong>[8h00 – 18h00]</strong>
                    <br />
                    Week-end sur demande pour clients sous contrat.
                  </p>
                  <a href="tel:0616633390" className="btn btn-primary">
                    Appeler maintenant
                  </a>
                </div>

                <div className="card">
                  <div className="card-icon"><Mail size={20} strokeWidth={2} /></div>
                  <h3>Adresse Email</h3>
                  <p style={{ marginBottom: 'var(--space-sm)' }}>
                    <a href="mailto:contact@futurexpress.fr" style={{ color: 'var(--bleu-electrique)', fontWeight: 600 }}>
                      contact@futurexpress.fr
                    </a>
                  </p>
                  <p>Envoi de vos demandes de devis détaillées, bordereaux et documents.</p>
                </div>

                <div className="card">
                  <div className="card-icon"><MapPin size={20} strokeWidth={2} /></div>
                  <h3>Siège &amp; Dépôt</h3>
                  <p style={{ marginBottom: 'var(--space-sm)' }}>
                    <strong>FuturExpress</strong>
                    <br />
                    [Adresse complète à compléter]
                    <br />
                    64000 Pau, France
                  </p>
                  <p>Accès quai / zone d’enlèvement sur rendez-vous.</p>
                </div>
              </div>

              {/* Formulaire contact rapide */}
              {sent ? (
                <div className="form-section" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 'var(--font-size-7xl)', marginBottom: 'var(--space-md)' }}><CheckCircle2 size={40} strokeWidth={2} /></div>
                  <h3 style={{ justifyContent: 'center' }}>Message envoyé !</h3>
                  <p style={{ color: 'var(--gris-texte)' }}>
                    Merci pour votre message. Nous revenons vers vous très rapidement.
                  </p>
                </div>
              ) : (
                <form className="form-section" id="contactForm" name={FORM_NAME} autoComplete="off" onSubmit={handleSubmit}>
                  <h3>Envoyez-nous un message</h3>
                  {/* Honeypot anti-spam Web3Forms (ne pas remplir) */}
                  <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
                  {status === 'error' && (
                    <div className="info-box error" role="alert" aria-live="polite">
                      <strong><AlertTriangle size={16} strokeWidth={2} className="mr-1" /> Erreur d’envoi :</strong> {errorMessage}
                    </div>
                  )}
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name">
                        Nom / Société <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        className="form-control"
                        required
                        placeholder="Votre nom"
                        autoComplete="name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-phone">
                        Téléphone <span className="required">*</span>
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        className="form-control"
                        required
                        placeholder="06 ..."
                        autoComplete="tel"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">
                      Email <span className="required">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      className="form-control"
                      required
                      placeholder="votre@email.fr"
                      autoComplete="email"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-subject">Sujet de votre message</label>
                    <select id="contact-subject" className="form-control" name="subject_select">
                      <option>Demande d’information générale</option>
                      <option>Suivi de livraison en cours</option>
                      <option>Demande de devis (rapide)</option>
                      <option>Autres</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-message">
                      Votre message <span className="required">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      className="form-control"
                      rows={5}
                      required
                      placeholder="Décrivez votre besoin..."
                      aria-required="true"
                    />
                  </div>
                  <div className="form-group">
                    <label style={{ display: 'flex', gap: 'var(--space-xs)', alignItems: 'flex-start', fontWeight: 'normal' }}>
                      <input type="checkbox" required id="contact-terms" name="terms" style={{ marginTop: 'var(--space-xs)' }} />
                      <span>
                        J’accepte le traitement de mes données selon la{' '}
                        <a href="/politique-confidentialite" style={{ color: 'var(--bleu-electrique)', textDecoration: 'underline' }}>
                          politique de confidentialité
                        </a>
                        . *
                      </span>
                    </label>
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={sending}>

                    {sending ? 'Envoi en cours…' : 'Envoyer le message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}

export default ContactPage
