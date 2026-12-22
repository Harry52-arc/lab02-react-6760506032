import { describe, it, expect } from 'vitest'
import { validateItem } from './validateItem'

const validValues = {
  name: 'เมาส์ไร้สาย',
  category: 'อุปกรณ์',
  price: '350',
  description: 'เมาส์สำหรับใช้งานทั่วไป',
}

describe('validateItem', () => {
  it('กรณีที่ 1: ข้อมูลถูกต้องทั้งหมด ต้องไม่มี error', () => {
    expect(validateItem(validValues)).toEqual({})
  })

  it('กรณีที่ 2: ปล่อยว่างทุกช่อง ต้องมี error ทั้ง 4 ช่อง', () => {
    const errors = validateItem({ name: '', category: '', price: '', description: '' })
    expect(Object.keys(errors)).toHaveLength(4)
  })

  it('กรณีที่ 3: ชื่อสั้นกว่า 3 ตัวอักษร ต้องมี error ที่ชื่อ', () => {
    const errors = validateItem({ ...validValues, name: 'ab' })
    expect(errors.name).toBe('ชื่อรายการต้องมีอย่างน้อย 3 ตัวอักษร')
  })

  it('กรณีที่ 4: ราคาไม่ใช่ตัวเลข ต้องมี error ที่ราคา', () => {
    const errors = validateItem({ ...validValues, price: 'abc' })
    expect(errors.price).toBe('ราคาต้องเป็นตัวเลขที่มากกว่า 0')
  })

  it('กรณีที่ 5: ราคาเป็น 0 ต้องมี error ที่ราคา', () => {
    const errors = validateItem({ ...validValues, price: '0' })
    expect(errors.price).toBe('ราคาต้องเป็นตัวเลขที่มากกว่า 0')
  })
})