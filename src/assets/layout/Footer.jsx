const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <section id='footer' className='flex justify-center py-4'>
      <p className='text-sm'>
        © {currentYear} Training Time | Todos los derechos reservados
      </p>
    </section>
  )
}

export default Footer