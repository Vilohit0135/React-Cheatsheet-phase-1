import React, {Component} from "react";

class ChildComponent extends Component{
    render(){
        return(
            <div>
                <button onClick={()=>this.props.callMethod('Rohan')}>
                    Click
                </button>
            </div>
        )
    };
};

export default ChildComponent;