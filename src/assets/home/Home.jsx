import { Link } from "react-router-dom"
import { Button } from "../components/Button"
import Footer from "../layout/Footer"

const Home = () => {
  return (
    <section className='flex flex-col flex-1 justify-center items-center text-center'>
      <div>

        <div className='py-4'>
          <h1 className='text-2xl md:text-5xl font-tittle'> Bienvenidos a <span className='text-primary'>Training time</span> </h1>
          <p className='text-xl md:text-2xl font-bold'> ¿Como quieres iniciar sesion? </p>
        </div>

        <div className='flex flex-col items-center gap-2 md:gap-4'>
          <Link to={'/coach'}> <Button tittle={'Coach'} /> </Link>
          <Link to={'/alumno'}> <Button tittle={'Alumno'} /> </Link>
        </div>

      </div>
    </section>
  )
}

export default Home