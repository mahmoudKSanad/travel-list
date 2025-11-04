import { useState } from "react";
import Logo from "./components/Logo"
import Form from "./components/Form"
import PackingList from "./components/PackingList"
import Stats from "./components/Stats"

export default function App() {
  const [item, setItem] = useState([])

  function handleAddItems(newItem) {
    setItem([...item, newItem])
  }

  function handleDeleteItem(id) {
    setItem((item) => item.filter(ele => ele.id !== id))
  }

  function handleToggle(id) {
    setItem(item => item.map(item => item.id === id ? { ...item, packed: !item.packed } : item))
  }


  function handleClear() {
    const confirmed = window.confirm('Are You Sure Of This?: ')

    if (confirmed) setItem([])
  }

  return <div className="app">
    <Logo />
    <Form onAddItem={handleAddItems} />
    <PackingList items={item} onDelItem={handleDeleteItem} onCheckItem={handleToggle} onClearItems={handleClear} />
    <Stats items={item} />
  </div>
}











