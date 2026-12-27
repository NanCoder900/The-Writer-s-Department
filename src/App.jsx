import React, { useState, useEffect } from 'react'
import Header from './components/Header/Header'
import About from './components/About/About'
import './styles/App.css'
import Contact from './components/Contact/Contact'
import Preloader from './components/Preloader'
import useAuth from './contexts/AuthContext'

function App() {
  const { loading } = useAuth();
  const [showPreloader, setShowPreloader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!loading) {
        setShowPreloader(false);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [loading]);

  if (showPreloader) return <Preloader />;

  return (
    <>

      <Header />
      <About />
      <Contact />
    </>
  )
}

export default App
