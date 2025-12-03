import React,{useState} from "react";

function MultipleFunction(){
    const [formData,setFormData] = useState({
        name:'Vilohit',
        email:'k.vilohit2000@gmail.com'
    });

    const handelChange=(e)=>{
        console.log(e.target.name)
        console.log(e.target.value)

        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };

    const handelChanges= (e)=>{
        e.preventDefault();
        console.log("Final Form",  formData)
    }
    
    return(
        <div>
            <form onSubmit={handelChanges}>
                <label>
                        Enter Name
                    </label>

                    <input type="text" name="name" value={formData.name} onChange={handelChange} ></input>

                    <br/>

                    <label>
                        Enter Email
                    </label>

                    <input type="email" name="email" value={formData.email} onChange={handelChange}></input>

                    <br/>

                    <button>Submit</button>
            </form>
        </div>
    )
};

export default MultipleFunction