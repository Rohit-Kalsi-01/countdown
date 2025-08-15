import { useMemo, useState } from "react"
import { useCustomMemo } from "./customusememo";


export const App=()=>{
  const[counter,setCounter]=useState(0);
   const[counterr,setCounterr]=useState(100);

  const squaredValue=()=>{
    console.log("Expensive Calculation");
    
    return counter*counter;
  }

  const val=useCustomMemo(squaredValue,[counter])

  return (
    <>
    <div>Counter :{counter}</div>
    <h2>Square :{val}</h2>
    <button onClick={()=>setCounter(counter+1)}>Increment</button>
    <div>decre:{counterr}</div>
     <button onClick={()=>setCounterr(counterr-1)}>Decrement</button>
  
    </>
  )
}