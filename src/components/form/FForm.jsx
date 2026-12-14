import { Form } from 'antd'

/**
 * Wrapper Form: layout vertikal, scrollToFirstError, dan `onFinish` menerima
 * values yang sudah terkumpul (tanpa state manual).
 *
 * Pakai `form` dari `Form.useForm()` bila perlu setFieldsValue / resetFields.
 */
export default function FForm({ children, ...rest }) {
  return (
    <Form layout="vertical" scrollToFirstError requiredMark="optional" {...rest}>
      {children}
    </Form>
  )
}

export { Form }
export const useForm = Form.useForm
export const useWatch = Form.useWatch
