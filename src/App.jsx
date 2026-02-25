import { useState } from 'react'
import './App.css'

function App() {

  const[count,setCount] = useState(0)
  const[rasm,setRasm] = useState(true)
  const[text,setText] = useState('')



  return (
    <>
    <div className="counter">
      <h1>Counter</h1>
      <button onClick={()=> setCount(count + 1)}>+</button>
      <h1>{count}</h1>
      <button onClick={()=> setCount(count - 1)}>-</button>
    </div><br /><br />
    <hr />

    <div className="rasm">
      <h1>Hidden Component</h1>
      <button onClick={()=> setRasm(true)}>Show</button>
      <button onClick={()=> setRasm(false)}>Hide</button>
      <img src="./image.png" alt="" style={{display: rasm ? 'block':'none'}} />
    </div><br /><br />
    <hr />

    <div className="input">
      <input type="text" onChange={(e) => setText(e.target.value)}/>
      <h3>{text}</h3>
    </div>

    </>


  )
}

export default App
