import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Services from './pages/Services'
import AboutUs from './pages/AboutUs'
import Portfolio from './pages/Portfolio'
import SinglePage from './pages/SinglePage'
import Footer from './components/Footer'
import Contact from './pages/Contact'

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header/>
      <main className="flex-1">
        <Routes>
          <Route  path='/' element={<Home/>}/>
          <Route  path='/services' element={<Services/>}/>
          <Route  path='/about-us' element={<AboutUs/>}/>
          <Route  path='/portfolio' element={<Portfolio/>}/>
          <Route  path='/contact' element={<Contact/>}/>
          <Route  path='/single-page/:id' element={<SinglePage />}/>
        </Routes>
      </main>
      <Footer/>
    </div>
  )
}

export default App