


// import React,{useState} from "react";

// function ObjectComponent(){
//     const obj ={
//         name:'Rohan',
//         age:23,
//         height:5.12,
//         isYoung:true
//     }

//     let changeState = ()=>{
//         setPerson({
//             name:'Rohit',
//             age:26,
//             height:6.12,
//             isYoung:false
//         })
//     }


//     const [person,setPerson] = useState(obj)
//     return(
//     <div>
//         <h1>{person.name}</h1>
//         <h1>{person.age}</h1>
//         <h1>{person.height}</h1>
//         <h1>{person.isYoung.toString()}</h1>
//         <button onClick={changeState}>Update</button>
//     </div>
//     );
// };

// export default ObjectComponent;



import React,{useState} from "react";

function ObjectComponent(){
    const obj ={
        name:'Rohan',
        age:23,
        height:5.12,
        isYoung:true
    }

    let changeState = ()=>{
        setPerson(previousState=>{ // when you want to change one parameter only
            return{
                ...previousState,
                name:'Aryan'
        }
        })
    }


    const [person,setPerson] = useState(obj)
    return(
    <div>
        <h1>{person.name}</h1>
        <h1>{person.age}</h1>
        <h1>{person.height}</h1>
        <h1>{person.isYoung.toString()}</h1>
        <button onClick={changeState}>Update</button>
    </div>
    );
};

export default ObjectComponent;
