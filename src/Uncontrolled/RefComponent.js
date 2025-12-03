import React,{Component, createRef} from "react";

class RefComponent extends Component{

    constructor(){
        super();
        this.nameref = createRef();
        this.ageref = createRef();
    }

    componentDidMount(){
        console.log(this.nameref)
        console.log(this.ageref)
        this.nameref.current.focus()
    }
    handleSubmit=(e)=>{
        e.preventDefault();
        console.log(this.nameref.current.value)
        console.log(this.ageref.current.value)
        let email = document.getElementById('email').value;
        console.log(email)

    }

    render(){
        return(
            <div>
                <form onSubmit={this.handleSubmit}>
                    <label>Enter name</label>
                    <input type="text" placeholder="name"  ref={this.nameref}></input>
                    <br/><br/>
                    <label>Enter age</label>
                    <input type="number" placeholder="age" ref={this.ageref}></input>
                    <br/><br/>
                    <label>Enter Email</label>
                    <input type="email" placeholder="Email" id="email"></input>
                    <br/><br/>
                    <button>
                        Submit
                    </button>
                </form>
            </div>
        )
    };
};

export default RefComponent;