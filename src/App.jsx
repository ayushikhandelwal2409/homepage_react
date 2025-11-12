import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Side_nav from './components/Side_nav'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <div>
    <Header></Header> 
    <Side_nav></Side_nav>
    <Footer></Footer>
    </div>
  )
}

export default App
