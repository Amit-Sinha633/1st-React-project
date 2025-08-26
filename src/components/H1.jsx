import React from 'react'
import { useState } from 'react';
function Amit1 (){
    const[Count,setCount]=useState(0);
    return <div style ={{textalign :"center",color:"red",backgroundColor:"yellow",padding:"Auto",margin:"Auto"}}>
        <p>Hey everyone this is a game where you can tap the increase button to increase and tap the decrease button to decrease</p>
        <p>Count:{Count}</p>
             <button onClick={()=>setCount(Count+1)}>INCREASE</button>
             <button onClick={()=>setCount(Count-1)}>DECREASE</button>
             <button onClick={()=>setCount(0)}>RESET</button>
             <button onClick={()=>setCount(Count*2)}>DOUBLE</button>        
        </div>
}
export default Amit1;
