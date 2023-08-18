import { Select, Button, Input, Popconfirm, message, Space, Divider } from 'antd';
import React, { useRef, useState, useCallback } from 'react';
import { PlusCircleOutlined, EditOutlined, DeleteOutlined, CheckOutlined } from '@ant-design/icons';
import styles from './formSelectInput.less'
import debounce from 'lodash/debounce';

type Option = { id?: number, value: string; }
interface StatusProps {
  options: Array<Option>;
  optionsOld: Array<Option>;
  placeholder: string;
  value?: string;
  onChange?: (value: string) => void;
  addOpiton?: (value: string) => void;
  resetOption?: any;
}

const BacklogStatus: React.FC<StatusProps> = (props) => {
  const {
    options,
    optionsOld,
    placeholder,
    value,
    onChange,
    addOpiton,
    resetOption,
  } = props

  const onSearch = (value) => {
		setSearchKeyFunc(value)
	}

	const setSearchKeyFunc = useCallback(debounce((value) => {
    if (value=='') {
      resetOption()
    } else {
      if (options.findIndex(m=>m.value.indexOf(value)>-1)==-1) {
        addOpiton(value)
      }
    }
	}, 800), [])

  const onChangeBefore = (value,option) => {
    typeof onChange === 'function' && onChange(value)
    if (optionsOld.findIndex(m=>m.value==value)>-1) {
      resetOption()
    }
	}

  return (
    <div className={styles.statusWrap}>
      <Select
        showSearch
        placeholder={placeholder}
        value={value}
        bordered={true}
        showArrow={false}
        onChange={(value,option) => {
          onChangeBefore(value,option)
        }}
        onSearch={(value) => {
          onSearch(value)
        }}
        optionLabelProp='label'
        dropdownMatchSelectWidth={true}
      >
        {
          options.map((item) => (
            <Select.Option value={item.value} key={item.value}>
              {item.value}
            </Select.Option>
          ))
        }
      </Select>
    </div>
  )
}

export default BacklogStatus;
