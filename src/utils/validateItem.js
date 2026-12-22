export function validateItem(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'กรุณากรอกชื่อรายการ'
  } else if (values.name.trim().length < 3) {
    errors.name = 'ชื่อรายการต้องมีอย่างน้อย 3 ตัวอักษร'
  }

  if (!values.category.trim()) {
    errors.category = 'กรุณากรอกหมวดหมู่'
  }

  if (!values.price.trim()) {
    errors.price = 'กรุณากรอกราคา'
  } else if (isNaN(Number(values.price)) || Number(values.price) <= 0) {
    errors.price = 'ราคาต้องเป็นตัวเลขที่มากกว่า 0'
  }

  if (!values.description.trim()) {
    errors.description = 'กรุณากรอกรายละเอียด'
  }

  return errors
}