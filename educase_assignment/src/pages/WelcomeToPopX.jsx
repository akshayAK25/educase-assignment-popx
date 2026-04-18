import React from 'react'
import { NavLink } from 'react-router-dom'
export default function WelcomeToPopX() {
  return (
    <>
    <div className='display' >
        <div className="title ">
            Welcome to PopX
        </div>
        <div className="subtitle">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </div>
        <NavLink to="/createaccount">
        <button className='create-account' >Create Account</button>
        </NavLink>
        <NavLink to="/signtoyuoraccount">
        <button className='already-regester' >Already Registered? Login</button>
        </NavLink>
    </div> 

    </>
  )
}
