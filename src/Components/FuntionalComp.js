import React, {useState} from "react";

function FuntionalComp(){
    const[count,setCount]=useState(0)
    const incerment=()=>{setCount(count+1)}
    const decerment=()=>{
        if(count>0){
           setCount(count-1) 
        }
        }
    return(
        <div className="counter-box">
            <h1>Function Component</h1>
            <p className="count-text">Count={count}</p>
            <div className="btn-group">
                <button onClick={incerment} className="btn">+</button>
                <button onClick={decerment} className="btn">-</button>
            </div>

        </div>
    )
};

export default FuntionalComp;