import React from "react";
let a = 10;
let msg = '';

if(a<5){
    msg='Hello'
}else{
    msg = 'world'
}
function Hello(){
    return(
        <div>
            <h1>Hello Everyone</h1>
            <p>{msg}</p>
            <h1>5+5</h1>
            <h1>{5+5}</h1>

        </div> 
    )
};

export default Hello;