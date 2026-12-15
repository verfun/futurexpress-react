import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'

const ZonesDeserviesPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <h1 className="section-title">Zones desservies</h1>
        <p className="section-subtitle">
          Nous couvrons l'ensemble de la Nouvelle-Aquitaine et ses villes principales.
        </p>
        <Outlet />
        <Footer />
      </main>
    </>
  )
}

export default ZonesDeserviesPage