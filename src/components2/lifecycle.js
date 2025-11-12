import React from "react"

class lifecycle extends React.Component{

    constructor(props){

        super(props);

        this.state={items:"Iphone"}
    }
componentDidMount(){
    console.log("✅ component create sucessfully")
}


render(){

    return(
        <div>
            <h2>state value:{this.state.items}</h2>
            
        </div>
    )
}

}

export default lifecycle