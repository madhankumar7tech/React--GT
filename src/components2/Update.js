import axios from "axios";
import { useState } from "react";

function Update(){

 const [user,setUser]= useState({name:"madhan",Email:"viky@123"});

 const handleclick =()=>{
    axios.put("https://jsonplaceholder.typicode.com/users/1",{
        name:"vasu",
        Email:"vasu@gmail.com"
    })

    .then(response =>{
        setUser(response.data);
        console.log("successfully..!" +response.data);
    })
    .catch(err =>{
        console.log("not found",err);
    })
 
}
return <div>
        <h2>this is update like put</h2>
        <p>name:{user.name}</p>
        <p>Email:{user.Email}</p>

        <button onClick={handleclick}>UPDATE USER</button>
    </div>


}

export default Update ;
