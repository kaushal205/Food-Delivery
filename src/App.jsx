import React, { useState } from 'react'
import Navbar from './components/Navbar/navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Foot from './components/Footer/Foot'
import LoginP from './components/LoginPopup/LoginP'



const App = () => {
  const [showLogin,setShowLogin] = useState(false)

  return (
   

    <>
    {/* notes ke 59 point pe if showlogin is true so we will display our LoginP compoment if false we return the <></> */}
    {showLogin?<LoginP setShowLogin={setShowLogin}/>:<></>}  
    
    <div className='app'>
      {/* 59th points pe now set the show login in naviagtion bar where we can convert true and false  after that destructure it in navigation bar component*/}
      <Navbar setShowLogin={setShowLogin}/> 
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/order' element={<PlaceOrder/>}/>
      </Routes>
      
</div>
<Foot/>
</>
  )
}

export default App
