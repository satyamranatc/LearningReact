import React from 'react'

export default function Admin() {

    function handleSubmit(e)
    {
        e.preventDefault();
        let Data = {
            name:e.target[0].value,
            price:e.target[1].value,
            poster:e.target[2].value,
        }
        

    }

  return (
    <div className='px-2 py-4 flex items-center justify-center h-[100vh]' >

        <form onSubmit={handleSubmit}  className='w-[80%] h-[600px] bg-slate-100 rounded-2xl shadow'>
            <p></p>
            <input type="text" className='w-1/2 px-3 py-2 rounded-2xl ' />
            <input type="text" className='w-1/2 px-3 py-2 rounded-2xl ' />
            <input type="text" className='w-1/2 px-3 py-2 rounded-2xl ' />
            <input type="text" className='w-1/2 px-3 py-2 rounded-2xl ' />

        </form>

    </div>
  )
}
