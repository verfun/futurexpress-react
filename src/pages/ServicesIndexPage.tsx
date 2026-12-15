import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'

const ServicesIndexPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <h1 className="section-title">Nos services</h1>
        <p className="section-subtitle">
          Nous proposons une gamme complète de services de transport et de logistique adaptés à vos besoins.
        </p>
        <Outlet />
        <Footer />
      </main>
    </>
  )
}

export default ServicesIndexPage