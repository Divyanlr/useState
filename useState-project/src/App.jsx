import { useState } from 'react'
import './App.css'
import Setstate from './components/Setstate'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Setstate />
    </>
  )
}

export default App
