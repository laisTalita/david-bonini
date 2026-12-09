
import { Routes, Route } from 'react-router-dom'
import Header from './componentes/Header'
import Footer from './componentes/Footer'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Especialidades from './pages/Especialidades'
import Sobre from './pages/Sobre'
import './App.css'

function App() {
  return (
    <>
     
      <div className='containerPseuHeader'>
        
        <div className='containerWidth'>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/especialidades" element={<Especialidades />} />
            <Route path="/sobre" element={<Sobre />} />
          </Routes>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default App
