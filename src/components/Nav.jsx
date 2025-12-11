import React from 'react'
import { Link } from 'react-router-dom'

function Nav() {
    const navlinks=[
        {text:"blogs",path:"/"},
        {text:"add blog",path:"/add"},
    ]
  return (
    <div className='d-flex justify-content-between bg-secondary text-white'>
        <div>
            <h1 className='fs-2'>Blog App</h1>
        </div>
        <div className='d-flex align-items-center'>
        {
            navlinks.map(item=>(
                <Link to={item.path} className='mx-4 text-decoration-none text-light' key={item.text}>{item.text}</Link>
            ))
        }
        </div>
        
    </div>
  )
}

export default Nav