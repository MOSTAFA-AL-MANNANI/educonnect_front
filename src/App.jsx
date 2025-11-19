import React, { useState } from 'react';
import './App.css'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import About from './compenents/laiding page/about'
import Contact from './compenents/laiding page/contact'
import Footer from './compenents/laiding page/footer'
import Home from './compenents/laiding page/home'
import Navbar from './compenents/laiding page/navbar'
import Services from './compenents/laiding page/services'
import User from './compenents/admin/User';
import Login from './compenents/laiding page/login';

// Component wrapper للتحكم بعرض Navbar/Footer
const Layout = ({ children }) => {
  const location = useLocation();
  const hideHeaderFooter = location.pathname === '/login' || location.pathname === '/user';

  return (
    <div className="App">
      {!hideHeaderFooter && <Navbar />}
      {children}
      {!hideHeaderFooter && <Footer />}
    </div>
  )
}

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [role, setRole] = useState(null);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login setToken={setToken} setRole={setRole} />} />
          {token && role === 'admin' && (
            <Route path="/user" element={<User />} />
          )}
        </Routes>
      </Layout>
    </Router>
  )
}

export default App;
