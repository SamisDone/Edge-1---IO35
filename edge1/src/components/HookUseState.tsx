import React, { useState } from 'react'

function HookUseState() {
  const [count, setCount] = useState(0)
 const handleAdd = () => {   setCount(count + 1)
 }
 const handleSubtract = () => {   setCount(count - 1)
 }
 const handleReset = () => {   setCount(0)  }
 const handleDouble = () => {   setCount(count * 2)  }

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={handleAdd}>Add</button>
      <button onClick={handleSubtract}>Subtract</button>
      <button onClick={handleReset}>Reset</button>    
      <button onClick={handleDouble}>Double</button>
    </div>
  )
}

export default HookUseState