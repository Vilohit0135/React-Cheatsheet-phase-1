import React,{useState} from "react";

function USArray(){

    let num = [2,3,4,5,6,7]
    let [numbers, setNumber]=useState(num)
    let changeArray=()=>{setNumber(previousState=>{ // add things to the exstitimg element
        return[
            ...previousState,
            Math.floor(Math.random()*50)
        ]
    })}
    return(
        <div>
            <ul>
                {numbers.map((n,i)=><li key={i}>{n}</li>)} 
            </ul>
            <button onClick={changeArray}>Change Array
            </button>
        </div>
    );
};

export default USArray;


// key usage in list and also if you need to add things to the exstitimg element