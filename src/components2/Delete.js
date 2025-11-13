import axios from "axios";
import { useState } from "react";

function Delete(){
    const [message,setMessage]= useState("");

    const deleteUser =()=>{

        axios.delete("https://jsonplaceholder.typicode.com/users/1")

        .then(()=>{
            setMessage("user data delete successfully")
            console.log("user data delete successfully")
        })
        .catch(()=>{
            console.log("error found")

        })

    }
    return <div style={{ color: 'darkblue', padding: '20px', textAlign:"center"}}>
            <h1 >This is delete user in json server</h1>
            <button onClick={deleteUser} >DELETE</button>
            <h2 style={{ color: 'red', border : "black"}} >{message}</h2>
        </div>
    
}
export default Delete