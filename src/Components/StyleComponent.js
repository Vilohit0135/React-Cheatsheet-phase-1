import React, {Component} from "react";
import '../styles/StyleComponent.css'

class StyleComponent extends Component{
    constructor(props){
        super(props);
        this.state={
            active:false
        }
    }
    handleClick=()=>{
        this.setState({
            active:true,
        })
    }
    render(){
        let obj1={
            color:'red',
            background:'yellow',
            fontSize:'50px',
        }
        // let obj2={
        //     fontSixe:'50px',
        //     fontFamily:'cooper'
        // }
        if(this.state.active){
            obj1.background='blue'
        }
        let x = this.props.check ?'myFont': 'myFont1'
        return(
            <div>
                <h1 className={`${x} myFont2`}>Vilu</h1>
                <button style={obj1} onClick={this.handleClick}>Click</button>
                {/* <h1 style={{...obj1,...obj2}}>Hello Vilohit</h1> */}
            </div>
        )
    }

}

export default StyleComponent;