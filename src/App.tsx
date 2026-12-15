import { Routes, Route } from 'react-router-dom'
import IndexPage from './pages/IndexPage'
import QuiSommesNousPage from './pages/QuiSommesNousPage'
import ServicesIndexPage from './pages/ServicesIndexPage'
import ServicesLivraisonExpressPage from './pages/ServicesLivraisonExpressPage'
import ServicesTransportPalettesPage from './pages/ServicesTransportPalettesPage'
import ServicesTransportDediePage from './pages/ServicesTransportDediePage'
import ServicesDernierKilometrePage from './pages/ServicesDernierKilometrePage'
import ServicesNavettesContratsPage from './pages/ServicesNavettesContratsPage'
import ContactPage from './pages/ContactPage'
import ReferencesTemoignagesPage from './pages/ReferencesTemoignagesPage'
import VehiculesCapacitesPage from './pages/VehiculesCapacitesPage'
import ZonesDeserviesPage from './pages/ZonesDeserviesPage'
import ZonesPauPage from './pages/ZonesPauPage'
import ZonesOrthezPage from './pages/ZonesOrthezPage'
import ZonesBayonnePage from './pages/ZonesBayonnePage'
import ZonesTarbesPage from './pages/ZonesTarbesPage'
import DevisPage from './pages/DevisPage'

function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<IndexPage />} />
        <Route path="/qui-sommes-nous" element={<QuiSommesNousPage />} />
        <Route path="/services" element={<ServicesIndexPage />} />
        <Route path="/services/livraison-express" element={<ServicesLivraisonExpressPage />} />
        <Route path="/services/transport-palettes" element={<ServicesTransportPalettesPage />} />
        <Route path="/services/transport-dedie" element={<ServicesTransportDediePage />} />
        <Route path="/services/dernier-kilometre" element={<ServicesDernierKilometrePage />} />
        <Route path="/services/navettes-contrats" element={<ServicesNavettesContratsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/references-temoignages" element={<ReferencesTemoignagesPage />} />
        <Route path="/vehicules-capacites" element={<VehiculesCapacitesPage />} />
        <Route path="/zones-desservies" element={<ZonesDeserviesPage />} />
        <Route path="/zones-desservies/pau" element={<ZonesPauPage />} />
        <Route path="/zones-desservies/orthez" element={<ZonesOrthezPage />} />
        <Route path="/zones-desservies/bayonne" element={<ZonesBayonnePage />} />
        <Route path="/zones-desservies/tarbes" element={<ZonesTarbesPage />} />
        <Route path="/devis" element={<DevisPage />} />
      </Routes>
    </main>
  )
}

export default App