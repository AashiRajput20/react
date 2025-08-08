import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter, setCounter] = useState(0)
  

  const addCount = function(){
    setCounter(counter+1)
  }
  const decCount = () => {
    if(counter==0){
      setCounter(counter)
    }
    else{
      setCounter(counter-1)
    }
  }
  return (
    <>
      <h1>chai aur react</h1>
      <p>counter: {counter}</p>
      <button onClick={addCount}>increase count</button>
      <br></br>
      <br></br>
      <button onClick={decCount}>decrease count</button>
    </>
  )
}

export default App
