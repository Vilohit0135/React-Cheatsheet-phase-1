import React from "react";

let a = 'Avi'
function HelloMessage(msg){
    return(
        <div>
            <h1>Hello {msg.name}</h1>
            <h1>age = {msg.age}</h1>
            <h1> {a}</h1>
        </div>
    )
};

export default HelloMessage


// props with functional components