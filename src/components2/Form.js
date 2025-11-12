
 import { useState } from "react";

function Form(){

    const[data,setData]=useState({username:"",email:"",password:""})

    const handleChange=(e)=>{

        const name=e.target.name;
        const value=e.target.value;
        setData((preData) => ({...preData,[name]:value}))
        console.log(data)

    }

    const handleSubmit=(e)=>{

        e.preventDefault();

    }

    return <div>
        <h1>register form</h1>
        <forms onSubmit={handleSubmit}>
            <input type="text" onChange={handleChange} placeholder="enter yr name" name="username"/><br/>
            <input type="Email" placeholder="enter yr Email" onChange={handleChange} name="email"/><br/>
            <input type="password" placeholder="enter yr password" onChange={handleChange} name="password"/><br/>

            <input type="submit" value="submit" onClick={handleSubmit}/>
        </forms>
    </div>
}
export default Form;