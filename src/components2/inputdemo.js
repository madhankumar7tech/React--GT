import { useState } from "react";

function Inputdemo(){
    const [name,setName]=useState("");

    function handle(event){
        setName(event.target.value);
    }

    return(
        <div>
            <input type="text" placeholder="enter your name" onChange={handle}/>
            <h1>name:{name}</h1>
        </div>
    )
    
}

export default Inputdemo;