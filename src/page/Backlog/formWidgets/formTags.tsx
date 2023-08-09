import { Select, Button, Input, Popconfirm, message, Space, Divider, Tag } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import { EditOutlined, PlusCircleOutlined, DeleteOutlined, PlusCircleFilled } from '@ant-design/icons';
import { CheckSmall } from '@icon-park/react';
import { addBlockTag, deleteBlockTag, updateTagList } from '../../../services/project/block'
import styles from './formTags.less';

type Option = { id?: number, tag: string; color: string,editFlag?: boolean }
interface StatusProps {
  options: Array<Option>;
  boardid: number,
  value?: number[];
  onOptionEdited: () => void;
  onChange?: (tagIds: number[]) => void;
  onSelect?: (tagId: number) => void;
  onDeselect?: (tagId: number) => void;
  onDeleteOption?: (res, tagId: number) => void;
}

const colorList = ['#E64566', '#AC48F4', '#5649F7', '#3491FA', '#61CFBE', '#63BB5C', '#ED6F20', '#F7CE03']
const defaultColor = colorList[0]
const ColorPicker = ({ show, chosenColor, setChosenColor,height,width }) => {
  if (!show) return null
  return (
    <div className={styles.colorPickerWrap} >
      {
        colorList.map((color) => (
          <div
            key={color}
            data-selected={chosenColor === color}
            className={styles.colorPickerIcon}
            style={{ backgroundColor: color, height, width}}
            onClick={() => {
              setChosenColor(color)
            }} >
            {
              chosenColor === color && <CheckSmall className={styles.tickMark} theme="filled" size={16} fill='#fff' />
            }
          </div>
        ))
      }
    </div>
  )
}

const BacklogTags: React.FC<StatusProps> = (props) => {
  const {
    onOptionEdited,
    boardid,
    value,
    options,
    onChange,
    onSelect,
    onDeselect,
    onDeleteOption,
  } = props

  const [open, setOpen] = useState<boolean>(false)
  const [isHover, setIsHover] = useState<string>()
  const [currentEditItem, setCurrentEditItem] = useState<Option>()
  const [showColorPicker, setShowColorPicker] = useState<boolean>(false)
  const inputRef = useRef()
  const selectWrapRef = useRef()

  const editFunc = async (type: 'add' | 'update' | 'delete', params) => {
    let res = null
    if (type === 'add') {
      res = await addBlockTag({ boardid, ...params })
    } else if (type === 'update') {
      res = await updateTagList(params)
    } else if (type === 'delete') {
      res = await deleteBlockTag(params)
      onDeleteOption(res, params.id)
    } else {
      console.error('type error')
    }

    if (res?.code === 0) {
      setCurrentEditItem(null)
      message.info('操作成功')
    }
    //   else if (res.code !== 10001) {
    //   message.error(res.msg)
    // } else {
    //   message.error(res.msg)
    // }

    // 通知外部组件刷新全局的模块列表
    onOptionEdited && onOptionEdited()
  }

  const tagRender = (props) => {
    const { label, value, closable, onClose } = props;
    const onPreventMouseDown = (event: React.MouseEvent<HTMLSpanElement>) => {
      event.preventDefault();
      event.stopPropagation();
    };
    return (
      <Tag
        color={options.find((item) => item.id === value)?.color}
        onMouseDown={onPreventMouseDown}
        closable={closable && isHover === value}
        onClose={onClose}
        onMouseMove={()=>{setIsHover(value)}}
        style={{ marginRight: 4 }}
        onClick={() => {
          setOpen(true)
        }}
      >
        {label}
      </Tag>
    );
  };

  return (
    <Space align='baseline'>

      <Select
        mode="multiple"
        optionLabelProp='label'
        placement='topLeft'
        value={value}
        bordered={false}
        showArrow={false}
        showSearch={false}
        open={open}
        onDropdownVisibleChange={(visible) => {
          options.map((op)=>op.editFlag = false);
          if (visible === false) {
            setCurrentEditItem(null)
          }
          setOpen(visible)
        }}
        dropdownClassName={styles.tagsDropdown}
        dropdownMatchSelectWidth={false}
        tagRender={tagRender}
        onChange={(value) => {
          typeof onChange === 'function' && onChange(value.filter((item)=>!!item))
        }}
        onSelect={(value) => {
          if(!value) {return }
          const editFlag = options.filter((item)=>item.id === value)[0].editFlag;
          if(editFlag) {return }
          typeof onSelect && onSelect(value)
        }}
        onDeselect={(value) => {
          typeof onDeselect && onDeselect(value)
        }}
        defaultActiveFirstOption={false}
        dropdownRender={(menu) => (
          <div className={styles.dropdownWrap} ref={selectWrapRef}>
            <div className={styles.tagsDropdownTop}>
              {`已选模块 ${value?.length || 0}/${options?.length || 0}`}
            </div>
            {menu}
            {
              currentEditItem && !currentEditItem.id &&
              <div
                tabIndex={-1}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.stopPropagation()
                    e.preventDefault()
                    const type = currentEditItem.id ? 'update' : 'add'
                    if (currentEditItem.tag.length > 0) {
                      editFunc(type, { ...currentEditItem })
                    }
                  }
                }}
              >
                <div className={styles.newItemWrap}  >
                  <div
                    className={styles.colorPickerTrigger}
                    onClick={() => setShowColorPicker(!showColorPicker)}
                  >
                    <div className={styles.colorPickerIcon} style={{ backgroundColor: currentEditItem.color }} />
                    <div
                      className={styles.triangle}
                      data-arrow={showColorPicker ? 'up' : 'down'}
                      style={{
                        // @ts-ignore
                        '--triggerColor': showColorPicker ? '#007AEB' : '#b7b7b7'
                      }}
                    />
                  </div>
                  <Input
                    ref={inputRef}
                    bordered={false}
                    placeholder={!currentEditItem ? "输入模块, 回车创建" : '编辑模块, 回车创建'}
                    value={currentEditItem?.tag}
                    onChange={(e) => {
                      const newValue = (e.target as HTMLInputElement).value.trim()
                      setCurrentEditItem({ ...currentEditItem, tag: newValue })
                    }}
                  />
                </div>
                <ColorPicker
                  height={18}
                  width={18}
                  chosenColor={currentEditItem?.color || defaultColor}
                  setChosenColor={(color) => {
                    setCurrentEditItem({ ...currentEditItem, color })
                    setShowColorPicker(false)
                  }}
                  show={showColorPicker && currentEditItem}
                />
              </div>
            }

            <Divider style={{ margin: 0 }} />

            <Button
              type="text"
              style={{ color: '#007AEB' }}
              icon={<PlusCircleOutlined />}
              onClick={() => {
                options.map((op)=>op.editFlag = false);
                setCurrentEditItem({ color: defaultColor, tag: '' })
              }}>
              新建模块
            </Button>
          </div>
        )}
      >
        {
          options.map((item) => (
            !item.editFlag?<Select.Option
              title={item.tag}
              key={item.id}
              value={item.id}
              label={item.tag}
            >
              <div
                className={styles.optionWrap}
                style={{ width: value?.find(i => i === item.id) ? '182px' : 'auto' }}
              >
                <Space size={8}>
                  <div className={styles.colourIcon} style={{ backgroundColor: item.color }} />
                  <span>{item.tag}</span>
                </Space>

                <Space
                  size={12}
                  style={{
                    display: currentEditItem?.id === item.id ? 'flex' : 'none'
                  }}
                  className={styles.actionGroup} >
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
                    placement={'leftTop'}
                    title="确认删除?"
                    okText="确定"
                    cancelText="取消"
                    getPopupContainer={() => selectWrapRef.current}
                    onConfirm={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      editFunc('delete', { id: item.id })
                    }}
                    onCancel={(e) => {
                      setOpen(true)
                      e.preventDefault()
                      e.stopPropagation()
                    }}
                  >
                    <DeleteOutlined onClick={(e) => e.stopPropagation()} />

                  </Popconfirm>

                </Space>

              </div>
            </Select.Option>:<div
              tabIndex={-1}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.stopPropagation()
                  e.preventDefault()
                  if (currentEditItem.tag.length > 0) {
                    editFunc('update', { ...currentEditItem })
                  }
                }
              }}
            >
              <div className={styles.newItemWrap}  >
                <div
                  className={styles.colorPickerTrigger}
                  onClick={() => setShowColorPicker(!showColorPicker)}
                >
                  <div className={styles.colorPickerIcon} style={{ backgroundColor: currentEditItem?.color }} />
                  <div
                    className={styles.triangle}
                    data-arrow={showColorPicker ? 'up' : 'down'}
                    style={{
                      // @ts-ignore
                      '--triggerColor': showColorPicker ? '#007AEB' : '#b7b7b7'
                    }}
                  />
                </div>
                <Input
                  ref={inputRef}
                  bordered={false}
                  placeholder={!currentEditItem ? "输入模块, 回车创建" : '编辑模块, 回车创建'}
                  value={currentEditItem?.tag}
                  onChange={(e) => {
                    const newValue = (e.target as HTMLInputElement).value.trim()
                    setCurrentEditItem({ ...currentEditItem, tag: newValue })
                  }}
                />
              </div>
              <ColorPicker
                height={12}
                width={12}
                chosenColor={currentEditItem?.color || defaultColor}
                setChosenColor={(color) => {
                  setCurrentEditItem({ ...currentEditItem, color })
                  setShowColorPicker(false)
                }}
                show={showColorPicker && currentEditItem}
              />
            </div>
          ))
        }
      </Select>
      {
        <PlusCircleFilled
          style={{
            color: open ? '#007AEB' : '#cdcdcd',
            marginLeft: value?.length ? '-11px' : '-20px',
          }}
          className={styles.addIcon}
          onClick={() => setOpen(true)}
        />
      }
    </Space>
  )
}

export default BacklogTags;
