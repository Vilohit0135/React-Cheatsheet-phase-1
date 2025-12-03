import React, { useState } from "react";

function Checkbox(){
    const [fruitsArray,setfruitsArray ] = useState([])
    const changeHandle=(e)=>{
        const value = e.target.value;
        console.log(value)
        console.log(e.target.checked)

        if(e.target.checked){
            setfruitsArray([
                ...fruitsArray,value
            ])
        }
        else{
            setfruitsArray(fruitsArray.filter((e)=>(e!==value)))
        }
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log(fruitsArray)
    }
    return(
        <div>
            <form onSubmit={handleSubmit}>
                <label> Select fruit</label>
                <br/>
                <input type="checkbox" name="fruits" value='Apple' onChange={changeHandle}></input>
                <label>Apple</label>
                <input type="checkbox" name="fruits" value='Bannana' onChange={changeHandle}></input>
                <label>Bannana</label>
                <input type="checkbox" name="fruits" value='Mango' onChange={changeHandle}></input>
                <label>Mango</label>
                <input type="checkbox" name="fruits" value='Grapes' onChange={changeHandle}></input>
                <label>Grapes</label>
                <br/>
                <button>Submit</button>
            </form>
        </div>
    )
};

export default Checkbox;