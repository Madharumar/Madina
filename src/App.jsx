import React, { useEffect } from 'react'
import Navbar from './components/Navbar/Navbar'
import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import Home from './pages/Home'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Account from './pages/Account'
import Signin from './pages/Signin';


function App() {
  const current_theme = localStorage.getItem('theme');
  const [theme, setTheme] = useState(current_theme? current_theme : 'light');

  useEffect (()=>{ localStorage.setItem('theme', theme); }, [theme]);
  return (
    <>
    <body className={`container ${theme}`}>
       <Navbar theme={theme} setTheme={setTheme} />
    </body>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/account" element={<Account />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>
    </>
  );


  
  
}

export default App
