import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../../firebase/config"
import { Button } from "../components/Button"

const Login = ( { rol } ) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password)
      navigate(rol === 'profe' ? '/home-coach' : '/home-alumno')
    } catch (err) {
      setError('Credenciales incorrectas')
    }
  }

  return (
    <section className='flex flex-col flex-1 justify-center items-center gap-4'>
      <h1 className='text-2xl font-tittle'> Ingresá como {rol === 'profe' ? 'Coach' : 'Alumno'} </h1>

      <input
        type='email'
        placeholder='Email'
        value={email}
        onChange={ (e) => setEmail(e.target.value) }
        className='border rounded px-3 py-2'
      />
      <input
        type='password'
        placeholder='Contraseña'
        value={password}
        onChange={ (e) => setPassword(e.target.value) }
        className='border rounded px-3 py-2'
      />

      { error && <p className='text-red-500 text-sm'> {error} </p> }

      <Button tittle={'Ingresar'} onClick={handleSubmit} />
    </section>
  )
}

export default Login