import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'

const VehiculesCapacitesPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <h1 className="section-title">Véhicules & Capacités</h1>
        <p className="section-subtitle">
          Découvrez notre flotte de véhicules et leurs capacités de charge.
        </p>
        <Outlet />
        <Footer />
      </main>
    </>
  )
}

export default VehiculesCapacitesPage