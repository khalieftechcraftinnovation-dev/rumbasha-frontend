import { Form } from 'antd'

/**
 * Wrapper Form: layout vertikal, scrollToFirstError, dan `onFinish` menerima
 * values yang sudah terkumpul (tanpa state manual).
 *
 * Pakai `form` dari `Form.useForm()` bila perlu setFieldsValue / resetFields.
 */
const SCROLL_TO_ERROR = { behavior: 'smooth', block: 'center' }

export default function FForm({ children, ...rest }) {
  return (
    <Form layout="vertical" scrollToFirstError={SCROLL_TO_ERROR} {...rest}>
      {children}
    </Form>
  )
}

export { Form }
export const useForm = Form.useForm
export const useWatch = Form.useWatch
