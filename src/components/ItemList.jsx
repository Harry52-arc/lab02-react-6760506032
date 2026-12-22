import useItems from '../hooks/useItems'
import ItemCard from './ItemCard'

export default function ItemList() {
  const { items } = useItems()

  if (items.length === 0) {
    return <p>ยังไม่มีรายการ (Empty)</p>
  }

  return (
    <div>
      {items.map((item) => (
        <ItemCard
          key={item.id}
          name={item.name}
          category={item.category}
          price={item.price}
          description={item.description}
        />
      ))}
    </div>
  )
}