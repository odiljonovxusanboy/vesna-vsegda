import Header from './components/Header'
import Hero from './components/Hero'
import Catalog from './components/Catalog'
import Promo from './components/Promo'
import Compositions from './components/Compositions'
import GiftCards from './components/GiftCards'
import Suppliers from './components/Suppliers'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Catalog />
        <Promo />
        <Compositions />
        <GiftCards />
        <Suppliers />
      </main>
      <Footer />
    </>
  )
}

export default App
