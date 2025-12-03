import React, {Component} from "react";
import Hello from "./Hello";

class EventBind extends Component{
    constructor(){
        super();
        // this.HelloEvent = this.HelloEvent.bind(this)                this is inside the construtor
        this.state = {
            name:'Amit'
        }
    }
    HelloEvent(){
        this.setState({
            name:'Rohan'
        })
    }

    render(){

        return(
            <div>
                <h1>{this.state.name}</h1>
                <button onClick={this.HelloEvent.bind(this)}>Click</button>  
            </div>
        )
    };
};

export default EventBind;



// event binding or use arrow funtion