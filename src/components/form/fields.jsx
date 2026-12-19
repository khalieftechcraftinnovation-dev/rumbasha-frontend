import {
  Checkbox,
  DatePicker,
  Input,
  InputNumber,
  Radio,
  Select,
  Slider,
  Switch,
  TimePicker
} from 'antd'

import FItem from './FItem'

// Props milik Form.Item; sisanya diteruskan ke komponen antd di dalamnya.
const itemKeys = [
  'name',
  'label',
  'rules',
  'extra',
  'tooltip',
  'help',
  'validateStatus',
  'dependencies',
  'initialValue',
  'noStyle',
  'hidden',
  'required',
  'validateTrigger',
  'normalize',
  'getValueFromEvent',
  'getValueProps',
  'shouldUpdate',
  'className',
  'style'
]

export function splitItemProps(props) {
  const item = {}
  const rest = {}
  for (const key of Object.keys(props)) {
    if (itemKeys.includes(key)) item[key] = props[key]
    else rest[key] = props[key]
  }
  return [item, rest]
}

/**
 * Pabrik field: membungkus komponen antd dengan FItem.
 * `valuePropName` untuk komponen non-standar (Switch/Checkbox → 'checked').
 */
function createField(Component, { valuePropName, defaultProps } = {}) {
  function Field(props) {
    const [item, rest] = splitItemProps(props)
    return (
      <FItem valuePropName={valuePropName} {...item}>
        <Component {...defaultProps} {...rest} />
      </FItem>
    )
  }
  Field.displayName = `F${Component.displayName || Component.name || 'Field'}`
  return Field
}

export const FInput = createField(Input)
export const FPassword = createField(Input.Password)
export const FTextArea = createField(Input.TextArea, { defaultProps: { rows: 4 } })
// maxLength: di atas 15–16 digit angka JavaScript kehilangan presisi, jadi input dibatasi
export const FInputNumber = createField(InputNumber, {
  defaultProps: { maxLength: 9, style: { width: '100%' } }
})
export const FSelect = createField(Select, {
  defaultProps: { allowClear: true, showSearch: true, optionFilterProp: 'label' }
})
export const FDatePicker = createField(DatePicker, { defaultProps: { style: { width: '100%' } } })
export const FRangePicker = createField(DatePicker.RangePicker, {
  defaultProps: { style: { width: '100%' } }
})
export const FTimePicker = createField(TimePicker, {
  defaultProps: { style: { width: '100%' } }
})
export const FRadioGroup = createField(Radio.Group)
export const FCheckboxGroup = createField(Checkbox.Group)
export const FCheckbox = createField(Checkbox, { valuePropName: 'checked' })
export const FSwitch = createField(Switch, { valuePropName: 'checked' })
export const FSlider = createField(Slider)
