import { Route, Routes, useLocation } from "react-router-dom"
import Navbar from "./assets/layout/Navbar"
import Home from "./assets/home/Home"
import HomeCoach from "./assets/home/HomeCoach"
import HomeAlumno from "./assets/home/HomeAlumno"
import Footer from "./assets/layout/Footer"

function App() {
  const location = useLocation()
  const routes = ['/']
  const ocultar = routes.includes(location.pathname)

  return (
    <div className='flex flex-col min-h-screen'>
      {!ocultar && <Navbar />}
      <main className='flex flex-col flex-1'>
        <Routes>
          <Route path='/' element={ <Home /> } />
          <Route path='/coach' element={ <HomeCoach /> } />
          <Route path='/alumno' element={ <HomeAlumno /> } />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
