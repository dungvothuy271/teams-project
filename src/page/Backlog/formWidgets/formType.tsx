import { Select } from 'antd';
import React, { useState } from 'react';

import styles from './formType.less'

const options = [
  { value: '微任务', label: '微任务' },
  { value: '缺陷', label: '缺陷' },
];

let timer = null
const BacklogType: React.FC<any> = (props) => {
  const {
    value,
    defaultValue,
    onChange,
  } = props

  const [open, setOpen] = useState(false);

  const onmouseenter = () => {
    setOpen(true)
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  const onMouseLeave = () => {
    timer = setTimeout(() => {
      setOpen(false)
    }, 80)
  }

  return (
    <Select
      className={styles.backlogTypeWrap}
      value={value}
      bordered={false}
      defaultValue={defaultValue}
      showArrow={false}
      dropdownMatchSelectWidth={81}
      optionLabelProp="label"
      onChange={(value) => {
        typeof onChange === 'function' && onChange(value)
      }}
      // style={{
      //   backgroundColor: open ? 'rgba(0, 0, 0, 0.1)' : 'rgba(0, 0, 0, 0.05)',
      // }}
      dropdownStyle={{padding: 0}}
      onMouseEnter={onmouseenter}
      onMouseLeave={onMouseLeave}
    >
      {
        options.map((item) => {
          const isCurrent = value === item.value
          return (
            <Select.Option
              key={item.value}
              value={item.value}
              className={styles.backlogTypeOption}
              data-selected={isCurrent}
              label={(
                <div className={styles.backlogTypeLabel}>
                  {
                    item.value === '微任务'?
                      <img src="https://public.osisbim.com/icon/apps/todo/todo_minitask_active.png" alt=""
                           style={{width: 14, marginRight: 4}}/>:
                      <img src="https://public.osisbim.com/icon/apps/todo/todo_bug_active.png" alt=""
                           style={{width: 14, marginRight: 4}}/>
                  }
                  {item.label}
                </div>
              )}
            >
              {
                isCurrent ?
                  item.value === '微任务'?
                    <img src="https://public.osisbim.com/icon/apps/todo/todo_minitask_active.png" alt="" className={styles.type_icon}/>:
                    <img src="https://public.osisbim.com/icon/apps/todo/todo_bug_active.png" alt="" className={styles.type_icon}/> :
                  item.value === '微任务'?
                    <img src="https://public.osisbim.com/icon/apps/todo/todo_minitask.png" alt="" className={styles.type_icon}/>:
                    <img src="https://public.osisbim.com/icon/apps/todo/todo_bug.png" alt="" className={styles.type_icon}/>
              }
              <span>{item.label}</span>
            </Select.Option>
          )
        })
      }
    </Select >
  )
}

export default BacklogType;
