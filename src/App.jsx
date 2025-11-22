
import { useState } from 'react'
import './App.css'
import Form from './components/Form'
import Logo from './components/Logo'
import PackingList from './components/PackingList'
import Stats from './components/Stats'
import './index.css'

// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: false },
// ];

function App() {

  const [items,setItems] = useState([]);
  function handleAddItems(item){
    setItems((items)=>[...items,item]);
  }

  function handleDeleteItem(id){
    setItems((items)=>items.filter((item)=>item.id != id));
  }

  function handleToggleItem(id){
    setItems((items)=>items.map((item)=>item.id === id ? 
  {...item,packed:!item.packed} : item))
  }

  function handleClearList(){
    const confirmed = confirm("Do you really wnat to delete it??")
    confirmed && setItems([]);
  }

  return (
    <div className='app'>
    <Logo/>
    <Form onAddItem={handleAddItems} />
    <PackingList  newItem={items} onDeleteItem={handleDeleteItem} OnToggleItem={handleToggleItem} onClearList={handleClearList} />
    <Stats items={items} />
    </div>
  )
}

export default App
