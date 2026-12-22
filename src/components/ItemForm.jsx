import { useState } from 'react'
import useItems from '../hooks/useItems'
import { validateItem } from '../utils/validateItem'

const emptyValues = { name: '', category: '', price: '', description: '' }

export default function ItemForm() {
  const { addItem } = useItems()
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | error | success

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const foundErrors = validateItem(values)
    setErrors(foundErrors)

    if (Object.keys(foundErrors).length > 0) {
      setStatus('error')
      return
    }

    setStatus('loading')
    setTimeout(() => {
      addItem({ ...values, price: Number(values.price) })
      setValues(emptyValues)
      setStatus('success')
    }, 5000)
  }

  const fieldStyle = { display: 'block', marginBottom: '0.75rem' }
  const errorStyle = { color: 'red', margin: 0 }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '1.5rem' }}>
      <label style={fieldStyle}>
        ชื่อรายการ
        <input name="name" value={values.name} onChange={handleChange} />
        {errors.name && <p style={errorStyle}>{errors.name}</p>}
      </label>

      <label style={fieldStyle}>
        หมวดหมู่
        <input name="category" value={values.category} onChange={handleChange} />
        {errors.category && <p style={errorStyle}>{errors.category}</p>}
      </label>

      <label style={fieldStyle}>
        ราคา (บาท)
        <input name="price" value={values.price} onChange={handleChange} />
        {errors.price && <p style={errorStyle}>{errors.price}</p>}
      </label>

      <label style={fieldStyle}>
        รายละเอียด
        <input name="description" value={values.description} onChange={handleChange} />
        {errors.description && <p style={errorStyle}>{errors.description}</p>}
      </label>

      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'กำลังบันทึก...' : 'เพิ่มรายการ'}
      </button>

      {status === 'loading' && <p>Loading: กำลังบันทึกข้อมูล...</p>}
      {status === 'error' && <p style={errorStyle}>Error: ข้อมูลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง</p>}
      {status === 'success' && <p style={{ color: 'green' }}>บันทึกรายการเรียบร้อย</p>}
    </form>
  )
}