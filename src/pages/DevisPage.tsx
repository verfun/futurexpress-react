import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'

const DevisPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <h1 className="section-title">Demande de devis</h1>
        <p className="section-subtitle">
          Remplissez le formulaire ci-dessous pour recevoir un devis personnalisé.
        </p>
        <Outlet />
        <Footer />
      </main>
    </>
  )
}

export default DevisPage