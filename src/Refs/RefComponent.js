import React, { Component, createRef } from "react";

class RefComponent extends Component{
    constructor(props){
        super(props);
        this.myRef=createRef()
    }

    componentDidMount(){
        console.log(this.myRef)
        console.log(this.myRef.current)
    }
    handleClick=()=>{
        this.myRef.current.style.color = "red"
    }
    render(){
        return(
            <div>
                <h1 ref={this.myRef}>Hello Everyone</h1>
                <button onClick={this.handleClick}>Click</button>
            </div>
        )
    }
};

export default RefComponent;