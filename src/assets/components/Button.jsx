export const Button = ( {tittle} ) => {
  return (
    <button className='flex justify-center text-center items-center'>
      <h1 className='text-2xl md:text-4xl p-3 md:p-4 bg-primary-bg hover:bg-primary-bg/50 rounded-2xl font-semibold'> {tittle} </h1>
    </button>
  )
}
