import { useState } from 'react'
import './App.css'
import './App.jsx'
export default function counter app() {
const [count, setCount] = useState(0)

  return (
  
    <>
      <section id="center">
        <div className="counter App">
          
        </div>
        <div>
          <h1>Counter App</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
        onClick="increment()">increment</button>
      <button
        onClick="decrement()">decrement</button>
      <button  
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      
          <h2> Id="count">0</h2>
          
                
      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )


export default App()}

