import { Component, useState } from "react";

function FunctionState(){
    let[counter,setCounter] = useState(0)
    const increase=()=>{
        setCounter(
            counter + 1
        )
    }
    const decrease=()=>{
        setCounter(
            counter - 1
        )
    }
        return(
            <div>
                <h1>{counter}</h1>
                <button onClick={increase}>Increment</button>
                <button onClick={decrease}>Dcrement</button>
            </div>
        )
    };


export default FunctionState;


// counter using state in function component