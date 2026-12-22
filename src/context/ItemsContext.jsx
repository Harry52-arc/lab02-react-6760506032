import { createContext, useState } from 'react'

export const ItemsContext = createContext(null)

export function ItemsProvider({ children }) {
  const [items, setItems] = useState([])

  const addItem = (item) => {
    setItems((prev) => [...prev, { id: Date.now(), ...item }])
  }

  return (
    <ItemsContext.Provider value={{ items, addItem }}>
      {children}
    </ItemsContext.Provider>
  )
}