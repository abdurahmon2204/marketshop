import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './assets/Components/Navbar.jsx'
import Product from './assets/Pages/Product/Product.jsx'
import OneProduct from './assets/Pages/OneProduct/OneProduct.jsx'
import Cart from './assets/Pages/Cart/Cart.jsx'
import Home from './assets/Pages/Home/Home.jsx'
import About from './assets/Pages/About/About.jsx'
import Contact from './assets/Pages/Contact/Contact.jsx'
import Login from './assets/Components/Login/Login.jsx'

function App() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product" element={<Product />} />
        <Route path="/product/:id" element={<OneProduct />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  )
}

export default App
