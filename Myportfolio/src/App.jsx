import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/MySection/Hero'
import About from './components/pages/About'
import Project from './components/pages/Project'
import Contact from './components/pages/Contact'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      {/* <Services/> */}
      <Project/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
