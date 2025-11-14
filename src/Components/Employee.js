import React, { Component } from "react";

class Employee extends Component{
    // constructor(props){
    //     super(props);
    //     this.state = {
    //         name : this.props.name,
    //         age:23,
    //         color:'blue'
    //     }
    // }

    state = {
        name : 'rohan',
         age:23,
        color:'blue'
    }

    changeName(){
        this.setState({
            name:'Rajiv',
            age:34,
            color:'red'
        })
    }
    render(){
        return(
            <div>
                <h1>
                    {this.state.name}
                   
                  
                </h1>
                <h1> {this.state.age}</h1>
                <h1>   {this.state.color}</h1>
                <button onClick={()=> this.changeName()}>Click</button>
            </div>
        )
    };
};

export default Employee 

// State