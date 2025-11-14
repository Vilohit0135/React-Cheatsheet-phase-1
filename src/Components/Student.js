import React, {Component} from "react";


class Student extends Component{
    constructor(props){
        super(props);
        console.log('It is a Constructor')
    }
    render(){
        return(
            <div>
                <h1>
                    Hello World {this.props.name}
                </h1>
            </div>
        )
    }

}

export default Student