import { useState } from "react"

export default function Counter(){
    const[Count, setCount] =useState(0)
    const handleAdd=()=>{
        //console.log('add button click')
        const newCount=Count+1
        setCount(newCount)
    }






    const counterStyle={
        border:'2px solid green'
    }
    return( <div style={counterStyle}>
        <h3>Count:{Count}</h3>
        <button onClick={handleAdd }>Add</button>

    </div>
    )

}