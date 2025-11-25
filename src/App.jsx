import { Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import Projects from './Pages/Projects'
import Experience from './Pages/Experience'
import Education from './Pages/Education'
import Resume from './Pages/Resume'
import Contact from './Pages/Contact'
import CodeCard from './components/CodeCard'

function App() {

  return (
    <>
      <Header/>
      <Routes>
      <Route path='' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/projects' element={<Projects/>}/>
      <Route path='/experience' element={<Experience/>}/>
      <Route path='/education' element={<Education/>}/>
      <Route path='/resume' element={<Resume/>}/>
      <Route path='/contact' element={<Contact/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
