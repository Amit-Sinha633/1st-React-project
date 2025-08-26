import React from 'react'
import useCountable from '../CustomsHooks/useH4';
const H4 = () => {
  const {count, increment, decrement, reset  }=useCountable(0)  ;  
  return (
  <div>
    <h1>count:{count}</h1>
    <button onClick={increment}>Increment</button>
     <button onClick={decrement}>Decrement</button>
        <button onClick={reset}>Reset</button>
        
  </div>  
  
    
  )
}

export default H4