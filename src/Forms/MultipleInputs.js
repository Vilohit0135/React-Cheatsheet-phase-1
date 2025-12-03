import React, {Component} from "react";

class MultipleInputs extends Component{
    constructor(props){
        super(props);
        this.state={
            name: 'Vilohit',
            email:'k.vilohit2000@gmail.com'
        }
    }

    handleChange = (e) =>{
        console.log(e.target.name)
        console.log(e.target.value)
        this.setState({
            [e.target.name]:e.target.value,
 
        });
    }
    // handleChangeE = (e) =>{
    //     this.setState({
    //         email:e.target.value,
 
    //     });
    // }

    render(){
        return(
            <div>
                <form>
                    <label>
                        Enter Name
                    </label>
                    <input type="text" name="name" value={this.state.name} onChange={this.handleChange} ></input>
                    <br/>
                    <label>
                        Enter Email
                    </label>
                    <input type="email" name="email" value={this.state.email} onChange={this.handleChange}></input>
                    <br/>
                    <button>Submit</button>
                </form>
            </div>
        )
    }

}

export default MultipleInputs;
