import { useState } from 'react'
import Navbar from "./components/Navbar"
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Events from './components/Events'
import Footer from './components/footer'
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Menu />
      <About />
      <Events/>
      <Footer/>
    </>
  )
}
export default App
