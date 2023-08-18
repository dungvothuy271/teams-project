import { Select, Space, Typography } from 'antd';
import React, { useState } from 'react';
import styles from './formProject.less';

const BacklogProject: React.FC<any> = (props) => {
  const {
    value,
    onChange,
    onSearch,
    options,
    prefix,
    customLabel,
    dropdownClassName,
    dropdownStyle,
    hideLabel
  } = props

  const [open, setOpen] = useState(false)

  return (
    <div className={styles.projectWrap}>
      {prefix}
      <Select
        className={styles.projectSelect}
        value={value}
        placeholder="查找项目"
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
        dropdownClassName={dropdownClassName}
        filterOption={(input, option) => {
          if (option.children) {
            return (option.children as any).toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
          return false
        }}
      >
        {
          options.map((item) => (
            <Select.Option
              label={
                // customLabel ? customLabel(item) :
                  <Space size={4}>
                    <Typography.Text type="secondary">
                      {hideLabel?'所属项目':''}
                    </Typography.Text>
                    <Typography.Text strong ellipsis title={item.name} style={{ width: '160px' }} >{item.name}</Typography.Text>
                  </Space>
              }
              value={item.boardid}
              key={item.project_taskid}>{item.name}</Select.Option>
          ))
        }
      </Select>
    </div >
  )
}

export default BacklogProject;
