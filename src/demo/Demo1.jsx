import React, { useState } from 'react'

export default function Demo1() 
{

    //count is state variable and setcount is method 
  const[count,setCount]=useState(0);

  function Increment()
  {
    //alert("increment")
    setCount(count+1)
  }

  function Decrement()
  {
   // alert("decrement")
   setCount(count-1)
  }


  return (
    <div>
      <h2>Counter App</h2>
      Count={count}
      <br/>
      <button onClick={Increment}>Increment</button><br/>
      <button onClick={Decrement}>Decrement</button>
    </div>
  )
}