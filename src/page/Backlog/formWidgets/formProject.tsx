import { Select, Space, Typography } from 'antd';
import React, { useEffect, useState } from 'react';
import styles from './formProject.less';

const BacklogProject: React.FC<any> = (props) => {
  const {
    currentValue,
    onChange,
    onSearch,
    options,
    prefix,
    customLabel,
    dropdownClassName,
    dropdownStyle,
    selectType,
    hideLabel
  } = props
  const [selectOptions, setSelectOptions] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (Array.isArray(options)) {
      setSelectOptions(options)
    } else {
      console.log(options, 'optionsoptionsoptions')
      if (typeof options === "function") {
        const result = options()
        result.then && typeof options === "function" && result.then((res) => {
          setSelectOptions(res)
        })
      } else {
        setSelectOptions(options)
      }
    }
  }, [options])

  useEffect(() => {
    console.log('optionsoptionsoptionsvalue', currentValue)
  }, [currentValue])

  console.log(options, 'optionsoptionsoptions', currentValue)

  return (
    <div className={styles.projectWrap}>
      {prefix}
      <Select
        className={styles.projectSelect}
        value={currentValue}
        placeholder="查找项目"
        mode={selectType}
        showSearch
        showArrow={false}
        optionFilterProp="children"
        optionLabelProp="label"
        bordered={false}
        onChange={onChange}
        open={open}
        onSearch={(e) => {
          onSearch(e)
        }}
        dropdownStyle={{
          width: '210px',
          ...dropdownStyle
        }}
        onDropdownVisibleChange={(open) => {
          setOpen(open)
        }}
        popupClassName={dropdownClassName}
        filterOption={(input, option) => {
          if (option.children) {
            return (option.children as any).toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
          return false
        }}
      >
        {
          selectOptions.map((item) => (
            <Select.Option
              label={
                // customLabel ? customLabel(item) :
                  // <Space size={4}>
                  //   <Typography.Text type="secondary">
                  //     {hideLabel?'所属项目':''}
                  //   </Typography.Text>
                  //   <Typography.Text strong ellipsis title={item.name} style={{ width: '160px' }} >{item.name}</Typography.Text>
                  // </Space>
                  item.label
              }
              value={item.value}
              key={item.value}>{item.label}</Select.Option>
          ))
        }
      </Select>
    </div >
  )
}

export default BacklogProject;
