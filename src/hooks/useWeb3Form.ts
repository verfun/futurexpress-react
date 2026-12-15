import { useState } from 'react'

export type Web3FormStatus = 'idle' | 'sending' | 'sent' | 'error'

interface UseWeb3FormOptions {
  subject: string
  fromName: string
}

interface UseWeb3FormResult {
  status: Web3FormStatus
  errorMessage: string
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => Promise<void>
  reset: () => void
}

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

/**
 * Hook d'envoi de formulaire via Web3Forms (sans backend).
 * - Construit un FormData depuis le <form> soumis (tous les champs nommés sont envoyés).
 * - Ajoute access_key (import.meta.env.VITE_WEB3FORMS_KEY), subject et from_name.
 * - Empêche le double envoi pendant l'envoi en cours.
 * - Réinitialise le formulaire après un succès.
 */
export function useWeb3Form({ subject, fromName }: UseWeb3FormOptions): UseWeb3FormResult {
  const [status, setStatus] = useState<Web3FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const reset = () => {
    setStatus('idle')
    setErrorMessage('')
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return

    const form = event.currentTarget
    const formData = new FormData(form)
    // DEBUG
    console.log('DEBUG KEY:', import.meta.env.VITE_WEB3FORMS_KEY)
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY
    formData.set('access_key', accessKey || '')
    formData.set('subject', subject)
    formData.set('from_name', fromName)

    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
      })
      const text = await response.text()
      let data: { success?: boolean; message?: string } = {}
      try {
        data = JSON.parse(text)
      } catch {
        data = {}
      }

      if (response.ok && data.success) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
        setErrorMessage(data.message || "L'envoi du formulaire a échoué. Merci de réessayer dans quelques instants.")
      }
    } catch {
      setStatus('error')
      setErrorMessage("Une erreur réseau est survenue. Vérifiez votre connexion puis réessayez.")
    }
  }

  return { status, errorMessage, handleSubmit, reset }
}

export default useWeb3Form
