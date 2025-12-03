import React, { useState } from "react";

function FuntionInput(){
    const [textArea, setTextArea] = useState("")
    const [dropDown, setdropDown] = useState("USA")
    const [checkbox, setcheckbox] = useState(false)
    const handelSumit = (e) =>{
        e.preventDefault()
        console.log('TextArea:',e.target[0].value)
        console.log('DropDown:',e.target[1].value)
        console.log('Checkbox:',e.target[2].checked)
    }
    return(
        <div>
            <form onSubmit={handelSumit}>
                <label style={{verticalAlign:'top'}}>Comment</label>
                <textarea cols={30} rows={5} value={textArea} onChange={(e)=>setTextArea(e.target.value)}></textarea>
                <br/>
                <label>Country</label>
                <select value={dropDown} onChange={(e)=>setdropDown(e.target.value)}>
                    <option>USA</option>
                    <option>FRANCE</option>
                    <option>INDIA</option>
                    <option>IRAN</option>
                </select>
                <br/>
                <label>I agree</label>
                <input type="checkbox" checked={checkbox} onChange={(e)=>setcheckbox(e.target.checked)}></input>
                <br/>
                <button>Submit</button>
            </form>
        </div>
    );
};

export default FuntionInput;