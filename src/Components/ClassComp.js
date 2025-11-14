import React, {Component} from "react";
import '../styles/comp.css'

class ClassComp extends Component{
    constructor(){
        super();
        this.state={
            count:0
        }

    }

    incerment=()=>{
        this.setState({count : this.state.count+1})
    }
    decerment=()=>{
        if(this.state.count > 0){this.setState({count : this.state.count-1})}
    }
    render(){
        return(
            <div className="counter-box">
                <h1>
                    Class Component
                </h1>
                <p className="count-text">Count={this.state.count}</p>
                <div className="btn-group">
                    <button onClick={this.incerment} className="btn">+</button>
                    <button onClick={this.decerment} className="btn">-</button>
                </div>

            </div>
        )
    };
};

export default ClassComp