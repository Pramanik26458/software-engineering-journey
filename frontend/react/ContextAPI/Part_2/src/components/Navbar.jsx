import React, { useContext } from 'react'
import { PostContextData } from '../context/PostContext'

const Navbar = (props) => {
  const data=useContext(PostContextData)
  return (
    <div className='h-10 w-full bg-emerald-600 p-5'>
        <h1>this is Navbar {data}</h1>
        {props.children}
    </div>
  )
}

export default Navbar