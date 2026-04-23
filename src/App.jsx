
import { Route,Routes } from 'react-router-dom'
import './App.css'
import LoginPage from './components/LoginPage'
import RegisterPage from './components/RegisterPage'
import ForgetPass from './components/ForgetPass'

import './App.css'

function App() {
  

  return (
    <>
     <Routes>
    <Route path="/" element={<LoginPage/>}/>
    <Route path="/register" element={<RegisterPage/>}/>
    <Route path="/forgetpass" element={<ForgetPass/>}/>
  
  </Routes>
    </>
     
      
  )
}

export default App
