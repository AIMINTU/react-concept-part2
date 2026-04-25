import { useState } from "react"

export default function Batsman(){
    const [runs,setRuns]=useState(0)
    const [sixex,setSixes]=useState(0)
    const handleSingle=()=>{
        const updatedRun=runs+1
        setRuns(updatedRun)
    }
    const handleWide=()=>{
        const updatedRun=runs+1
        setRuns(updatedRun)
    }
    const handleNoball=()=>{
        const updatedRun=runs+1
        setRuns(updatedRun)
    }
    const handleTwo=()=>{
        const updatedRun=runs+2
        setRuns(updatedRun)
    }
    const handleThree=()=>{
        const updatedRun=runs+3
        setRuns(updatedRun)
    }
    const handleSix=()=>{
        const updatedRun=runs+6
        const undatedsixes=sixex+1
        setSixes(undatedsixes)
        setRuns(updatedRun)
    }
    const handleFour=()=>{
        const updatedRun=runs+4
        setRuns(updatedRun)
    }
  
   const handleAdd4 = (num) =>{
      const newNumber=5+num
    }



    return (
        <div>
            <h2>Player: Bangladeshi</h2>
            <small>sixes:{sixex}</small>
            {
              runs>50 && <p>Your score is: 50</p>
            }
            <h2>Scrore:{runs}</h2>
            <button onClick={handleSingle}>Single:</button>
            <button onClick={handleTwo}>Two:</button>
            <button onClick={handleThree}>3three:</button>
            <button onClick={handleFour}>Four:</button>
            <button onClick={handleSix}>Six:</button>
            <button onClick={handleWide}>WIde:</button>
            <button onClick={handleNoball}>NoBall:</button>
        </div>
    )
}