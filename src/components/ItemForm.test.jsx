import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ItemsProvider } from '../context/ItemsContext'
import ItemForm from './ItemForm'

function renderForm() {
  return render(
    <ItemsProvider>
      <ItemForm />
    </ItemsProvider>
  )
}

describe('ItemForm', () => {
  it('กรณีที่ 6: แสดงช่องกรอกครบ 4 ช่อง และปุ่มเพิ่มรายการ', () => {
    renderForm()
    expect(screen.getByLabelText('ชื่อรายการ')).toBeInTheDocument()
    expect(screen.getByLabelText('หมวดหมู่')).toBeInTheDocument()
    expect(screen.getByLabelText('ราคา (บาท)')).toBeInTheDocument()
    expect(screen.getByLabelText('รายละเอียด')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'เพิ่มรายการ' })).toBeInTheDocument()
  })

  it('กรณีที่ 7: กดส่งโดยไม่กรอก ต้องแสดงข้อความ Error', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.click(screen.getByRole('button', { name: 'เพิ่มรายการ' }))
    expect(screen.getByText('กรุณากรอกชื่อรายการ')).toBeInTheDocument()
    expect(screen.getByText(/Error: ข้อมูลไม่ถูกต้อง/)).toBeInTheDocument()
  })

  it('กรณีที่ 8: กรอกถูกต้องแล้วกดส่ง ต้องแสดงสถานะ Loading', async () => {
    const user = userEvent.setup()
    renderForm()
    await user.type(screen.getByLabelText('ชื่อรายการ'), 'เมาส์ไร้สาย')
    await user.type(screen.getByLabelText('หมวดหมู่'), 'อุปกรณ์')
    await user.type(screen.getByLabelText('ราคา (บาท)'), '350')
    await user.type(screen.getByLabelText('รายละเอียด'), 'เมาส์ใช้งานทั่วไป')
    await user.click(screen.getByRole('button', { name: 'เพิ่มรายการ' }))
    expect(screen.getByText(/Loading: กำลังบันทึกข้อมูล/)).toBeInTheDocument()
  })
})