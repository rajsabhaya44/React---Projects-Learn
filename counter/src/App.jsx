import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  let [counter, setCounter] = useState(4)
  const addValue=()=>{
    if(counter>20)alert("you reached maximum limit")
    setCounter(counter+1)
}
const removeValue=()=>{
  if(counter>0)alert("you reached minimmum limit")
  setCounter(counter-1)
}
  return (
    <>
      <h1>React</h1>
      <h2>Counter Value:{counter}</h2>
      <button onClick={addValue}>increase value {counter}</button>
      <br/>
      <button onClick={removeValue}>decrease value {counter}</button>
    </>
  )
}

export default App
