import { Routes, Route } from 'react-router-dom'
import IndexPage from './pages/IndexPage'
import QuiSommesNousPage from './pages/QuiSommesNousPage'
import ServicesIndexPage from './pages/ServicesIndexPage'
import ContactPage from './pages/ContactPage'
import ReferencesTemoignagesPage from './pages/ReferencesTemoignagesPage'
import VehiculesCapacitesPage from './pages/VehiculesCapacitesPage'
import ZonesDeserviesPage from './pages/ZonesDeserviesPage'
import DevisPage from './pages/DevisPage'

function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/qui-sommes-nous" element={<QuiSommesNousPage />} />
        <Route path="/services" element={<ServicesIndexPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/references-temoignages" element={<ReferencesTemoignagesPage />} />
        <Route path="/vehicules-capacites" element={<VehiculesCapacitesPage />} />
        <Route path="/zones-desservies" element={<ZonesDeserviesPage />} />
        <Route path="/devis" element={<DevisPage />} />
      </Routes>
    </main>
  )
}

export default App