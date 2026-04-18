import React from 'react'
import { NavLink } from 'react-router-dom'
export default function CreateYourAccount() {
  return (
    <>
    <div className="display">
     <div className="title-welcome ">Create your PopX account</div> 
            <form>
                <div className="inputs">
                    <div className="input-group">
                    <label>Full Name<span>*</span></label>
                    <input type="text" required/>
                    </div>
                </div>

                <div className="inputs">
                    <div className="input-group">
                    <label>Phone number<span>*</span></label>
                    <input type="text" required/>
                    </div>
                </div>

                <div className="inputs">
                    <div className="input-group">
                    <label>Email address <span>*</span></label>
                    <input type="text" required/>
                    </div>
                </div>

                <div className="inputs">
                    <div className="input-group">
                    <label>Password<span>*</span></label>
                    <input type="text" required/>
                    </div>
                </div>

                <div className="inputs">
                    <div className="input-group">
                    <label>Companay name<span>*</span></label>
                    <input type="text" required/>
                    </div>
                </div>

                <div className="radio-group">
                    <label className='agency_label' >Are you an Agency?</label>
                    
                    <div className="radios">
                        <div className="radio-and-label">
                            <input type="radio" className='radio' name='agency' value="yes"/>
                            <label htmlFor='agency' >Yes</label>
                        </div>
                        <div className="radio-and-label">
                            <input type="radio" className='radio' name='agency' value="no"/>
                            <label htmlFor='agency' >No</label>
                        </div>

                    </div>
                </div>
            </form>
            <NavLink to="/accountsetting">
            <button className='create-account create-your-account-page'  >Create Account</button>
            </NavLink>


    </div>
    </>
  )
}
