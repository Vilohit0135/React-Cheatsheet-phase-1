import React, {useEffect, useState} from "react"

function FunctionEffect(){

    let [counter,setCounter]=useState(0);
    let[name,setName]=useState('Rohan')
    useEffect(()=>{
        console.log('State is rendered' + counter)
    },[counter])
    useEffect(()=>{
        console.log('State is rendered' + name)
    },[name])
    return(
        <div>
            <h1>{counter}</h1>
            <button onClick={()=>setCounter(counter+1)}>Increment</button>
            <button onClick={()=>setName('VILOHIT')}>Change Name</button>
        </div>
    )
}

export default FunctionEffect;