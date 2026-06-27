import { Menu, User } from "lucide-react"

const Navbar = () => {
  return (
    <section className='w-full p-4 md:p-8'>
      <div className='flex justify-between items-center'>
        
        <button>
          <Menu className='w-6 md:w-8 h-6 md:h-8'/>
        </button>

        <div>
          <h1 className='text-2xl md:text-4xl font-tittle text-primary '> Training Time </h1>
        </div>

        <button>
          <User className='w-6 md:w-8 h-6 md:h-8'/>
        </button>

      </div>
    </section>
  )
}

export default Navbar
