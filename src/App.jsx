import './App.css'
import Login from './pages/login/Login'
import Registration from './pages/Registration/Registration'
import Home from './pages/Home/Home'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import CategoryBlogs from './pages/CategoryBlogs/CategoryBlogs'
import Dedicatedblogs from './pages/Dedicatedblogs/Dedicatedblogs'
import { Routes,Route } from 'react-router-dom'

function App() {
  

  return (
    <>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/Registration' element={<Registration/>}/>
      <Route path='/Blogs/:category' element={< CategoryBlogs />}/>
      <Route path='/Blog/:id' element={< Dedicatedblogs />}/>
    </Routes>
    <Footer/>
    
    </>
  )
}

export default App
