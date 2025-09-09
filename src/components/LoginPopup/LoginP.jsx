import React, { useState } from 'react'
import './LoginP.css'
import { assets } from '../../assets/assets'

const LoginP = ({setShowLogin}) => {
  const [currState, setCurrState] = useState ("Login")
  return (
    <div className='login-popup'>
      <form action="" className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img onClick={() => setShowLogin(false)} src={assets.cross_icon} alt="" />

        </div>
        <div className="login-popup-inputs">
          {currState ==="Login"?<></>: <input type="text" placeholder='Your Name' required />}
          
          <input type="email" placeholder='Your Email' required />
          <input type="Password" placeholder='Password' required />

        </div>
        <button>{currState === "SignUp"?"Create account":"Login"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By Continuiing, i agree to the term of use & privacy policy</p>
        </div>
        {/* using ternery operator here */}
        {currState==="Login"
        ?
        <p>Create a new account? <span onClick={()=> setCurrState("SignUp")} >Click here</span></p>
        :
        <p>Already have an account? <span onClick={()=> setCurrState("Login")} >Login here</span></p>
        }
        
        

      </form>
      
    </div>
  )
}

export default LoginP

