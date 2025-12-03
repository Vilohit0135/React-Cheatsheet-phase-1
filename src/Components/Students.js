import React, {Component} from "react";

function Students(props){
    const names=['Anil','Ravi','Kumar']
    // const numbers=[2,3,4,5,6]
    
    // const students=[
    //     {
    //         name:'Vilu',
    //         age:24
    //     },
    //     {
    //         name:'Kushi',
    //         age:23
    //     },
    //     {
    //         name:'Mimi',
    //         age:47
    //     },
    // ]
    let studentNames = names.map((std,index)=><li key={index}> {std}</li>)
    return(
        <div>
            <ul>{studentNames}</ul>
        </div>
    )
}

export default Students;

//list rendering