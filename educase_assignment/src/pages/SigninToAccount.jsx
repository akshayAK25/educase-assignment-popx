import React from 'react'
import { NavLink } from 'react-router-dom'
export default function SigninToAccount() {
  return (
    <>
      <div className="display">
        <div className="title-welcome">
            Signin to your PopX account
        </div>
        <div className="subtitle signin-sub">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </div>


        <div className="sign-inputs">

            <div className="input-group">
            <label>Email address <span>*</span></label>
            <input type="text" required/>
            </div>
            <div className="input-group">
            <label>Email address <span>*</span></label>
            <input type="text" required/>
            </div>

            <NavLink to="/accountsetting">
            <button className=' signin-to-acc-page'  >Login</button>
            </NavLink>


        </div>

    
      </div>
    </>
  )
}
