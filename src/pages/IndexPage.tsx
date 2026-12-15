import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Hero from '../components/Hero'
import ServicesIndex from '../pages/ServicesIndexPage'
import Footer from '../components/Footer'
import Header from '../components/Header'

const IndexPage: React.FC = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesIndex />
        <Footer />
      </main>
    </>
  )
}

export default IndexPage