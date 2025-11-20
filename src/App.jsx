import React from 'react'
import { BrowserRouter , Routes, Route} from 'react-router-dom'
import Navbar from './Components/Nav bar/Navbar'
import AboutUs from './Components/About/AboutUs'
const App = () => {
  return (
    <div><BrowserRouter>
    <Routes><Route path="/pooja" element={<Navbar/>}/>
    <Route path="/aboutus" element={<AboutUs/>}/>

    </Routes></BrowserRouter>
      </div>
  )
}

export default App