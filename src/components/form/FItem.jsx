import { Form } from 'antd'

/**
 * Wrapper Form.Item. Semua komponen F* memakainya, jadi value/onChange/error
 * ditangani oleh antd Form (tidak perlu useState per field).
 */
export default function FItem({ name, label, rules, extra, children, ...rest }) {
  return (
    <Form.Item name={name} label={label} rules={rules} extra={extra} {...rest}>
      {children}
    </Form.Item>
  )
}
