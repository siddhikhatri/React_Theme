import About from './About'
import Contact from './Contact'
import Home from './Home'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'

export default function App()
{
  return(
  <>
  <Router>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/home" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/contact" element={<Contact/>}/>
    </Routes>
  </Router>
  
  </>)
}