import React, { useState } from 'react'
import Item from './Item';
// const initialItems = [
//     { id: 1, description: "Passports", quantity: 2, packed: true },
//     { id: 2, description: "Socks", quantity: 12, packed: false },
//   ];

const PackingList = ({newItem ,onDeleteItem ,OnToggleItem , onClearList}) => {

  const [sortBy,setSortBy] =useState("input");

  let sortedItems;

  if (sortBy==="input") sortedItems = newItem;

  if (sortBy ==="description")
    sortedItems =newItem.slice().sort((a,b)=>a.description.localeCompare(b.description));

  if (sortBy ==="packed")
    sortedItems =newItem.slice().sort((a,b)=> Number(a.packed) - Number(b.packed));


  return (
    <div className='list'>
      <ul>{sortedItems.map((item)=><Item item={item} key={item.id} onDeleteItem={onDeleteItem} OnToggleItem={OnToggleItem}   />)}</ul>

      <div className='action' >
        <select  value={sortBy}  onChange={(e)=>setSortBy(e.target.value)} >
          <option value="input" >Sort By input order</option>
          <option value="description" >Sort By description</option>
          <option value="packed" >Sort By packed status</option>
        </select>
        <button onClick={onClearList}>Clear List</button>
      </div>
    </div>
  )
}

export default PackingList
