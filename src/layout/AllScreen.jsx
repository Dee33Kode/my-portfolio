import React from 'react'
import Header from '../static/Header'
import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Project from '../components/sections/Project'
import Contact from '../components/sections/Contact'

const AllScreen = () => {
  return (
    <div>
        <Header/>
        <Hero/>
        <About/>
        <Project/>
        <Contact/>
    </div>
  )
}

export default AllScreen;