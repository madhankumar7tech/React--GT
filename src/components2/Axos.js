import axios from "axios";
import { useEffect, useState } from "react";

function Axos(){

const [users,setUsers]=useState([])

useEffect(()=>{

    axios.get("https://jsonplaceholder.typicode.com/users")

    .then(response=>{
        setUsers(response.data);
        console.log(response.data);
    })

    .catch(error=>{
        console.log("No Data found....!,try again")
    })

},[])



    return (
        <div>
            <h1>this is called as axios</h1>
            {
                users.map(users=>(
                    <div key={users.id}>
                        <h2>{users.name}</h2>
                        <h2>Email:{users.email}</h2>
                        <p>phone:{users.phone}</p>
                    </div>

                ))
            }
        </div>

    );
}

export default Axos 