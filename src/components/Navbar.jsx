import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <Link to="/">Home</Link>
      <Link to="/items">Items</Link>
      <Link to="/about">About</Link>
      <span style={{ marginLeft: 'auto' }}>นายบัดรูลฮีซาม สนิ 6760506032</span>
    </nav>
  )
}