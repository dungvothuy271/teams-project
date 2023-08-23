import { Select } from 'antd';
import React from 'react';
import { CheckSmall, Fire } from '@icon-park/react';
import styles from './formPriority.less';

const priorityArray = [
  {
    title: 'P1',
    key: 1,
  },
  {
    title: 'P2',
    key: 2,
  },
  {
    title: 'P3',
    key: 3,
  },
  {
    title: 'P4',
    key: 4,
  },
]

const IconText = ({ text, type, label }: any) => (
  <div className={styles.optionLeft}>
    {type === 4?<img src="https://public.osisbim.com/icon/apps/todo/todo_priority.png" alt=""
                     style={{width: 16, paddingBottom: label ? 3 : 0, verticalAlign: 'middle'}}/>
      :<img src={`https://public.osisbim.com/icon/apps/todo/todo_priority_p${type}.png`} alt=""
            style={{width: 16, paddingBottom: label ? 3 : 0, verticalAlign: 'middle'}}/>}
    <span style={{ margin: '0 4px', verticalAlign: 'middle' }}>{text}</span>
  </div>
)

const BacklogPrioritySelect: React.FC<any> = (props) => {
  const {
    value,
    onChange,
  } = props

  return (
    <div className={styles.priorityWrap }>
      <Select
        // open={true}
        placeholder="优先级"
        bordered={false}
        showArrow={false}
        value={value}
        dropdownStyle={{
          padding: '8px 0',
        }}
        onChange={(value) => {
          typeof onChange === 'function' && onChange(value)
        }}
        optionLabelProp='label'
        popupMatchSelectWidth={160}
        filterOption={(input, option) => {
          if (option) {
            return (option.children as any).toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
          return false
        }}
        menuItemSelectedIcon={<CheckSmall className={styles.icon} theme="two-tone" size="16" fill={['#007AEB', '#007AEB']} />}
      >
        {
          priorityArray.map((item, key) => {
            return (
              <Select.Option
                key={key}
                value={item.key}
                className={styles.option}
                label={<IconText text={item.title} type={item.key} label={true}/>}
              >
                <IconText text={item.title} type={item.key}/>
              </Select.Option>
            )
          })
        }
      </Select>
    </div>
  )
}

export default BacklogPrioritySelect;
