export const CardAlumno = ( {photo, name, discipline} ) => {
  return (
    <div className='bg-muted p-4 md:p-8 rounded-2xl flex gap-2 md:gap-4 cursor-pointer hover:scale-105 transform transition-all ease-in-out duration-300'>
      <div className='bg-blue-500 rounded-full'>
        <img src={photo} className='w-14 md:w-18 h-full' />
      </div>

      <div className='flex flex-col items-start'>
        <h1 className='text-2xl md:text-4xl'> {name} </h1>
        <p className='text-xl md:text-2xl'> {discipline} </p>

      </div>

    </div>
  )
}
