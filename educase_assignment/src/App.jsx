import React from 'react'
import WelcomeToPopX from './pages/WelcomeToPopX'
import "./App.css"
import{Route ,BrowserRouter ,Routes} from "react-router-dom"
import CreateYourAccount from './pages/CreateYourAccount'
import AccountSettings from './pages/AccountSettings'
import SigninToAccount from './pages/SigninToAccount'
export default function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<WelcomeToPopX/>} />
      <Route path='/createaccount' element={<CreateYourAccount/>} />
      <Route path='/accountsetting' element={<AccountSettings/>} />
      <Route path='/signtoyuoraccount' element={<SigninToAccount/>} />
    </Routes>
    </BrowserRouter>
    </>
  )
}
