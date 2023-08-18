import { Select, Button, Input, Popconfirm, message, Space, Divider } from 'antd';
import React, { useRef, useState } from 'react';
import { PlusCircleOutlined, EditOutlined, DeleteOutlined, CheckOutlined } from '@ant-design/icons';
import { addStatusList, deleteStatusList, updateStatusList } from '../../../services/project/block';
import styles from './formStatus.less'

type Option = { id?: number, label: string; value: string,editFlag?: boolean }
interface StatusProps {
  options: Array<Option>;
  boardid: number,
  value?: string;
  onChange?: (value: string) => void;
  prefix?: React.ReactNode;
  onOptionEdited?: () => void;
  onDeleteOption?: (res: any, value: any) => void;
}

const BacklogStatus: React.FC<StatusProps> = (props) => {
  const {
    onOptionEdited,
    boardid,
    value,
    options,
    onChange,
    prefix,
    onDeleteOption,
  } = props

  const [currentEditItem, setCurrentEditItem] = useState<Option>()
  const [open, setOpen] = useState<boolean>(false)
  const inputRef = useRef()

  const editFunc = async (type: 'add' | 'update' | 'delete', params) => {
    let res = null
    if (type === 'add') {
      res = await addStatusList({ boardid, sequence: 1, ...params })
    } else if (type === 'update') {
      res = await updateStatusList(params)
    } else if (type === 'delete') {
      res = await deleteStatusList(params)
      onDeleteOption(res, params)
    } else {
      console.error('type error')
    }
    console.log('asdada', res)
    if (res?.code === 0) {
      setCurrentEditItem(null)
      message.info('操作成功')
    }

    // 通知外部组件刷新全局的状态列表
    onOptionEdited && onOptionEdited()
  }


  return (
    <div className={styles.statusWrap}>
      {prefix}
      <Select
        placeholder="添加状态"
        value={value}
        bordered={false}
        showArrow={false}
        onChange={(value) => {
          typeof onChange === 'function' && onChange(value)
        }}
        onSelect={(value) => {
          if(!value) {return }
          const op = options.find((item)=>String(item.id) === value)
          const editFlag = op?.[0].editFlag;
          if(editFlag) {return }
        }}
        optionLabelProp='label'
        dropdownMatchSelectWidth={210}
        open={open}
        onDropdownVisibleChange={(visible) => {
          options.map((op)=>op.editFlag = false);
          if (visible === false) {
            setCurrentEditItem(null)
          }
          setOpen(visible)
        }}
        dropdownRender={(menu) => (
          <div className={styles.dropdownWrap}>
            {menu}
            {
              currentEditItem && !currentEditItem.id &&
              <div style={{ margin: '' }}>
                <Input
                  ref={inputRef}
                  className={styles.statusInput}
                  placeholder={currentEditItem.id ? '编辑状态, 回车创建' : '输入状态, 回车创建'}
                  value={currentEditItem?.label}
                  onChange={(e) => {
                    const newValue = (e.target as HTMLInputElement).value.trim()
                    setCurrentEditItem({ ...currentEditItem, value: newValue, label: newValue })
                  }}
                  onPressEnter={(e) => {
                    e.stopPropagation()
                    const type = currentEditItem.id ? 'update' : 'add'
                    if (currentEditItem.value.length > 0 && currentEditItem.value !== value) {
                      editFunc(type, { ...currentEditItem, title: currentEditItem.value })
                    }
                  }}
                />
              </div>
            }

            <Divider style={{ margin: 0 }} />
            <Button
              className={styles.addBtn}
              type="text"
              icon={<PlusCircleOutlined />}
              onClick={() => {
                options.map((op)=>op.editFlag = false);
                setCurrentEditItem({ value: '', label: '' })
              }}>
              新建状态
            </Button>
          </div>
        )}
      >
        {
          options.map((item) => (
            !item.editFlag?
            <Select.Option className={styles.optionWrap} value={item.label} key={item.value}>
              <div className={styles.option}>
                <span className={styles.text} title={item.label}>{item.label}</span>

                <div
                  className={styles.btnGroup}
                  style={{ display: currentEditItem?.id === item.id ? 'flex' : 'none' }}
                >
                  <EditOutlined
                    onClick={(e) => {
                      e.stopPropagation()
                      setCurrentEditItem(item)
                      options.map((op)=>op.editFlag = false);
                      item.editFlag = true;
                      setTimeout(() => {
                        (inputRef?.current as HTMLElement)?.focus()
                      }, 0)
                    }}
                  />

                  <Popconfirm
                    title="确认删除?"
                    okText="确定"
                    cancelText="取消"
                    onConfirm={(e) => {
                      e.stopPropagation()
                      editFunc('delete', { id: item.id })
                    }}
                    onCancel={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                    }}
                  >
                    <DeleteOutlined className={styles.deleteIcon} onClick={(e) => e.stopPropagation()} />
                  </Popconfirm>

                  {
                    value === item.value &&
                    <Divider className={styles.divider} type="vertical" />
                  }
                </div>


                {
                  value === item.value &&
                  <div className={styles.checkmarkArea}>
                    <CheckOutlined />
                  </div>
                }
              </div>
            </Select.Option>:
            <div style={{ margin: '' }}>
              <Input
                ref={inputRef}
                className={styles.statusInput}
                placeholder={currentEditItem ? '编辑状态, 回车创建' : '输入状态, 回车创建'}
                value={currentEditItem?.label}
                onClick={(e)=>e.stopPropagation()}
                onChange={(e) => {
                  const newValue = (e.target as HTMLInputElement).value.trim()
                  setCurrentEditItem({ ...currentEditItem, value: newValue, label: newValue })
                }}
                onPressEnter={(e) => {
                  e.stopPropagation()
                  const type = currentEditItem.id ? 'update' : 'add'
                  if (currentEditItem.value.length > 0 && currentEditItem.value !== value) {
                    editFunc(type, { ...currentEditItem, title: currentEditItem.value })
                  }
                }}
              />
            </div>
          ))
        }

      </Select>
    </div>
  )
}

export default BacklogStatus;
