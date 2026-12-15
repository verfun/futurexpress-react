import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'

const QuiSommesNousPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <h1 className="section-title">Qui sommes-nous ?</h1>
        <p className="section-subtitle">
          Nous sommes une entreprise de transport et de logistique spécialisée dans les services express
          à travers la Nouvelle-Aquitaine et au-delà.
        </p>
        <Outlet />
        <Footer />
      </main>
    </>
  )
}

export default QuiSommesNousPage