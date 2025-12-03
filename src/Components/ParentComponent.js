import React, {Component} from "react";
import ChildComponent from "./ChildComponent";

class ParentComponent extends Component{
    ParentMethod=(childname)=>{
        alert('Hello from Parent '+ childname)
    }
    render(){
        return(
            <div>
                <ChildComponent callMethod={this.ParentMethod} />
            </div>  
        )
    };
};

export default ParentComponent;
