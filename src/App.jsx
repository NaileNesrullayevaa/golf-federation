
import './App.css'
import Footer from './components/footer/Footer'
import MyRouter from './routes/MyRouter'
import Header from './components/header/Header'
import HeaderContextProvider from './context/Header-context'
import Calendar from './components/calendar/Calendar'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [pathname])

  return (
    <>
      <Header />
      <MyRouter />
      <Footer />
    </>
  )
}

export default App
