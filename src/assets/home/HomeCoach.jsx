import { CardAlumno } from '../components/CardAlumno'
import foto from '/fotoCarnet.png'

const alumnos = [
  { id: 1, photo: foto, name: 'Lucas', discipline: 'Musculacion', },
  // { id: 2, photo: foto, name: 'Valentina', discipline: 'Pilates', },
  // { id: 3, photo: foto, name: 'Isabella', discipline: 'Crossfit', },
]

const HomeCoach = () => {

  return (
    <section className='flex flex-col flex-1 items-center text-center'>
      
      <div className='flex flex-col gap-4 w-full px-4 md:px-64'>
        { alumnos.map( item => (
          <CardAlumno key={item.id} photo={item.foto} name={item.name} discipline={item.discipline} />
        ) ) }
      </div>
      
    </section>
  )
}

export default HomeCoach
