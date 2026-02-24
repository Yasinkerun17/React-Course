import React, { useState } from 'react'
import './Counter.css'

const Counter = () => {
    const [count, setCount] = useState(0)
  return (
    <div className='counter-container'>
      <p id='para'>you have clicked {count} times</p>
      <button onClick={() => {setCount(0)}}>reset</button>
      <button id='btn' onClick={() => { setCount(count+1)}}>Add</button>
      <button id='btn' onClick={() => { setCount(count-1)}}>Min</button>
    </div>
  )
}

export default Counter
