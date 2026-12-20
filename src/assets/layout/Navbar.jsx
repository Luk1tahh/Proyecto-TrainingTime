import { Menu, User } from "lucide-react"
import { useState } from "react"

const menu = [
  { id: 1, name: 'Alumnos' },
  { id: 2, name: 'Rutinas' },
  { id: 3, name: 'Gimnasios' },
  { id: 4, name: 'Test' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <section className='w-full p-4 md:p-8'>
      <div className='flex justify-between items-center'>
        
        {/* MENU */}
        <div className='relative'>
          <button onClick={ () => setMenuOpen(!menuOpen) }>
            <Menu className='w-6 md:w-8 h-6 md:h-8' />
          </button>

          { menuOpen && (
            <div className='absolute top-full left-0 bg-secondary-bg text-2xl md:text-4xl text-primary rounded-lg p-6 z-10'>
              { menu.map( item => 
                <h1 key={item.id} className='cursor-pointer'> 
                  {item.name} 
                </h1> 
              ) }
            </div>
          ) }
        </div>
        

        {/* LOGO CENTRAL */}
        <div>
          <h1 className='text-2xl md:text-4xl font-tittle text-primary '> Training Time </h1>
        </div>

        {/* PERFIL - button */}
        <button>
          <User className='w-6 md:w-8 h-6 md:h-8'/>
        </button>

      </div>
    </section>
  )
}

export default Navbar
