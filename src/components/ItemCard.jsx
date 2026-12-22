export default function ItemCard({ name, category, price, description }) {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '1rem', marginBottom: '0.5rem' }}>
      <h3>{name}</h3>
      <p>หมวดหมู่: {category}</p>
      <p>ราคา: {price} บาท</p>
      <p>{description}</p>
    </div>
  )
}