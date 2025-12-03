import React, { useEffect, useRef } from "react";

function FunctionInput(){
    const FirstRef =  useRef()
    const LastRef =  useRef()
    useEffect(()=>{
        console.log(FirstRef)
        console.log(LastRef)
        // console.log(myRef.current)
        FirstRef.current.focus();
        FirstRef.current.style.color = 'red'
    })

    // const handleClick = () =>{
    //     myRef.current.style.color = 'red'
    // }
    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log('Full name = ', FirstRef.current.value)
        console.log('Last name = ', LastRef.current.value)
    }
    return(
        <div>
            {/* <h1 ref={myRef}>Hello Everyone</h1>
            <button onClick={handleClick}>Click</button> */}
            <form onSubmit={handleSubmit}>
                <label>
                    Enter First Name: 
                </label>
                <input type="text" placeholder="First Name" ref={FirstRef}></input>
                <br/><br/>
                <label>
                    Enter Last Name: 
                </label>
                <input type="text" placeholder="First Last" ref={LastRef}></input>
                <br/><br/>
                <button>Submit</button>
            </form>
        </div>
    )
};

export default FunctionInput;