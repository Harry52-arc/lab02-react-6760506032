import { useContext } from 'react'
import { ItemsContext } from '../context/ItemsContext'

export default function useItems() {
  const context = useContext(ItemsContext)

  if (context === null) {
    throw new Error('useItems ต้องใช้ภายใน ItemsProvider')
  }

  return context
}