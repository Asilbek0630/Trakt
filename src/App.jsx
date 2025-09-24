import React from 'react'
import i18n from "./assets/i18n.js/i18n"
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Section from './components/Section/Section'
import About from './components/About/About'
import Transport from './components/Transport/Transport'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Header/>
      <Hero/>
      <Section/>
      <About/>
      <Transport/>
      <Footer/>
    </div>
  )
}

export default App