import React from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Sections from './components/Sections'

const App = () => {
  return (
    <div>
      <Navbar>
      Some content for navbar
      </Navbar>
      <Footer />
      <Sections>
        <h2>Hello</h2>
        <h3>Ram</h3>
        </Sections>    
        </div>
  )
}

export default App