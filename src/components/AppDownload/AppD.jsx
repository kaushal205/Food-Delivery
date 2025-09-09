import React from 'react'
import './AppD.css'
import { assets } from '../../assets/assets'

const AppD = () => {
  return (
    <div className='app-download' id='app-download'>
        <p>For Better Expernience Download <br /> <b>Tomato App</b> </p>
        <div className="app-download-platforms">
            <img src={assets.play_store} alt="" />
            <img src={assets.app_store} alt="" />

        </div>
      
    </div>
  )
}

export default AppD
