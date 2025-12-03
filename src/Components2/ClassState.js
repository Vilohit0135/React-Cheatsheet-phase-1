import { Component } from "react";

class ClassState extends Component{
    constructor(props){
    super(props);
    this.state = {
        counter:0
    }
    }
    increase=()=>{
        this.setState({
            counter:this.state.counter +1
        })
    }
    decrease=()=>{
        this.setState({
            counter:this.state.counter - 1
        })
    }
    render(){
        return(
            <div>
                <h1>{this.state.counter}</h1>
                <button onClick={this.increase}>Increment</button>
                <button onClick={this.decrease}>Dcrement</button>
            </div>
        )
    };
};

export default ClassState;


// counter using state in class component