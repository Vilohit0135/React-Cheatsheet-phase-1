import React, {useState} from "react";


function Step1Input(){
    const[inputValue,setInputValue]=useState("");

    function handelChanges(e){
        setInputValue(e.target.value);
    };

};

