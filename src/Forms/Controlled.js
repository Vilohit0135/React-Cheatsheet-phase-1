import React, { Component } from "react";

class Controlled extends Component{
    constructor(props){
        super(props);
        this.state={
            data:'Rohan'
        }
    }
    handelForm=(e)=>{
        console.log(e.target.value)
        this.setState({
            data:e.target.value.toLowerCase().substring(0,11)
        })
    }
    handelForms=(e)=>{
        e.preventDefault()
        console.log(e.target[0].value)
    }
    render(){
        return(
            <div>
                <form onSubmit={this.handelForms}>
                    <label>Enter name</label>
                    <input type="text" value={this.state.data} onChange={this.handelForm}></input>
                    <br/>
                    <button>Submit</button>
                </form>
            </div>
        )
    }
};

export default Controlled;