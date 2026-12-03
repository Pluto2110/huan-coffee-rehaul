
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import HomeScreen from './HomeScreen'
import ProductScreen from './ProductScreen'
import MenuScreen from './MenuScreen'
import AboutScreen from './AboutScreen'

function App() {
  return (
    <BrowserRouter>
      <div>
        <Header />

        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/product/:id" element={<ProductScreen />} />
          <Route path="/menu" element={<MenuScreen />} />
          <Route path="/about" element={<AboutScreen />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
