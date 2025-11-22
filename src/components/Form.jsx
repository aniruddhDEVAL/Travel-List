import React, { useState } from 'react'

const Form = ({onAddItem}) => {

  const handleSubmit = (e)=>{
    e.preventDefault();
    const newItem = {description , quantity , packed:false,id:Date.now() };
    console.log(newItem);
    newItem.description !=="" && onAddItem(newItem);
    newItem.description ==="" && alert("Type to add new item") 
    setDescription("");
    setQuantity(1);
  }

  const[description,setDescription] = useState("")
  const[quantity,setQuantity] = useState(1)


  return (
    <form onSubmit={handleSubmit} className='add-form'>
        <h3>What do you need for your 😍 trip?</h3>
        <select value={quantity} onChange={(e)=>setQuantity(Number(e.target.value))} >
          { Array.from( {length:20} , (_,i)=>i+1 ).
           map( (num) => (<option key={num} value={num}>{num}</option> ) )
          }
        </select>
        <input placeholder='item...' type='text' value={description} onChange={(e)=>setDescription(e.target.value)} />
        <button>Add</button>
    </form>
  )
}

export default Form
