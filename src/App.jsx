
import './App.css'
import Counter from './Counter'
import Batsman from './Batsman'

function App() {
  function handleClick(){
    alert("i am cliked")
  }

  const handleClick3 =()=>{
    alert('Alert3')

  }

   const handleAdd5 = (num) =>{
      const newNumber=num+5
      alert(newNumber)
    }


  return (
    <>
    <h2>Batsman</h2>
    <Batsman></Batsman>
    <h1>Counter button</h1>
    <Counter></Counter>


    <h2>Make some button</h2>
    <button onClick={handleClick}>Click me</button>
    <button onClick={function handleClick2(){
      alert('click2')
    }}>Click me2</button>

    <button onClick={handleClick3}>Click me3</button>
    <button onClick={()=>{alert('alert4')}}>Click me4</button>
    <button onClick={()=>handleAdd5(10)}>Click add 5</button>
   
      
    </>
  )
}

export default App
