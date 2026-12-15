import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'

const ContactPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <h1 className="section-title">Contactez-nous</h1>
        <p className="section-subtitle">
          Vous pouvez nous joindre par téléphone ou via le formulaire ci-dessous.
        </p>
        <Outlet />
        <Footer />
      </main>
    </>
  )
}

export default ContactPage