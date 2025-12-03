// import React,{useState} from "react";

// function UScomponent(){
//     const [state , setState] = useState('Rohan')
//     return(
//     <div>
//         <h1>{state}</h1>
//         <button onClick={()=>setState('Aryan')}>Update</button>
//     </div>
//     );
// };

// export default UScomponent;


import React,{useState} from "react";

function UScomponent(){
    const myArray = useState('Rohan')
    let changeState=()=>{
        myArray[1]('Aryan')
    }
    return(
    <div>
        <h1>{myArray[0]}</h1>
        <button onClick={changeState}>Update</button>
    </div>
    );
};

export default UScomponent;
