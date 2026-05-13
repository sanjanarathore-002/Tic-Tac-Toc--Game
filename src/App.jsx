import React from 'react'
import WelcomePage from './Components/WelcomePage'
import { Route ,Routes } from 'react-router-dom'
import Main from './Components/Main'
import EnterName from './Components/EnterName'

const App = () => {
  return (
    
    
     <Routes>
      
      <Route path='/' element={<WelcomePage/>}/>
      <Route path='/entername' element ={<EnterName/>}/>
      <Route path='/main' element={<Main/>}/>
     </Routes>
  // <>
  // <EnterName/>
  // </>
   
  
  )
}

export default App;
