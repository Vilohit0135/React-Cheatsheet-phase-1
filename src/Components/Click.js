import React, {Component} from "react";

// class Click extends Component{
//     // HelloFunction(){
//     //     alert('Hello World')
//     // }
//     render(){
//         const HelloFunction = (name)=>{alert('Hello '+name)}
//         return(
//             <div>
//                 <button onClick={()=>HelloFunction(this.props.name)}>Click</button>
//             </div>
//         )
//     }
// }
function Click(props){
    

    function HelloFunction(name){
        alert('Hello '+name)
    }
    return(
        <div>
            <button onClick={()=>HelloFunction(props.name)}>Click</button>
        </div>
    )
}

export default Click;


//event and event handeling