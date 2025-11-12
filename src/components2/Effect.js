import { useEffect, useState } from "react"

function Effect(){

    const [value,setvalue]=useState({num:0})
    useState([data,setData]=useState({count:10}))

    useEffect(()=>{

        alert("welcome")

    })

    function handleNum(){
        setvalue({num:value.num+1})
    }

    function handleData(){
        setData({count:data.count+1})
    }
    return(
        <div>
            <h1>this is use effect</h1>
            <h1>state1:{value.num}</h1>
            <h1>state1:{data.count}</h1>
            <button onclick={handleNum}>handleClick</button>
            <button onclick={handleData}>handleData</button>
        </div>
    
    )
}
export default Effect