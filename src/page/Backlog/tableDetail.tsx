import React, { useEffect, useState, useRef } from 'react'
import InputArea from './Conversation/inputArea'
import { sendDynamic, getDynamic, deleteComment, getChangeLog, updateCard } from '../../services/project/block'
import { v1 as uuidv1 } from 'uuid';
import { List, Tabs, Popconfirm, Input, Button, DatePicker, Form, Select, message, Space, Divider, InputNumber, Typography, Avatar, Dropdown, Menu } from 'antd';
import {Leaf, ElementDom, elementDictionarie, uploadPastePro } from '../../utils/help'
import { Delete, Calendar, CloseSmall, Fire, Page, More, People, Peoples, Stopwatch, Layers } from '@icon-park/react';
import UploadArea from './uploaderArea';
import moment from 'moment';
import styles from './tableDetail.less';
import { DefaultUpIcon, DefaultDownIcon, SecondaryUpIcon, SecondaryDownIcon, DefaultMoreIcon, CloseIcon } from 'src/components/common/Icons'
import BacklogFormStatus from './formWidgets/formStatus';
import statusSvg from './formWidgets/statusSvg'
import BacklogTagFormTags from './formWidgets/formTags';
import BacklogPriority from './formWidgets/formPriority';
import BacklogType from './formWidgets/formType';
import BacklogProject from './formWidgets/formProject';
import projectSvg from './formWidgets/projectSvg'
import BacklogEditor from './formWidgets/formEditor';
import { deleteCard } from '../../services/project/block'
import Icon from '@ant-design/icons';
import dayjs from 'dayjs';
import type { MenuProps } from 'antd';
import {CopyrightOutlined} from "@ant-design/icons";

const { Option } = Select


type ChatAreaProps = {
  editingItem: { [key: string]: any },
  commentFreshFlag,
  closeDrawer: () => void
}

const items: MenuProps['items'] = [
  {
    label: '删除',
    key: '1',
  },
];

const TableDetail: React.FC<ChatAreaProps> = (props) => {
  const [inputHeight, setInputHeight] = useState(50)
  const [dropFlag, setDropFlag] = useState(false)
  const [messageList, setMessageList] = useState([])
  const [changeLog, setChangeLog] = useState([])
  const messageListRef = useRef<HTMLDivElement>(null!)
  const [form] = Form.useForm();
  const { editingItem, commentFreshFlag, closeDrawer } = props

  useEffect(() => {
    getMessage()
    fetchChangeLog()
  }, [editingItem, commentFreshFlag])

  const addComment = (value) => {
    const uuid = uuidv1()
    // 加载处理
    if(typeof value === 'string'){
      const token = JSON.parse(localStorage.getItem('token'));
      const msgList = [...messageList];
      msgList.push({
        content:`{"file":{"filename":"${value}","size":11,"url":""},"uuid":""}`,
        id: 0,
        sender: 11,
        tags: "",
        group_id: 0,
        up: 0,
        timestamp: Number(moment().format('x'))/1000,
        status: 0,
        uuid: "58d06f80-fa0c-11ed-bfef-0b2133c96254",
        real_name: token.name,
        avatar: token.avatar,
        receiver: 9977,
        best_reply: 0,
        reference: "743c2ca4-63ca-4e52-9e41-00b5627fd898",
        reference_count: 0,
        loadFlag: true,
        replys: null
      })
      setMessageList(msgList)
      return
    }
    // 文件上传失败时刷新评论列表处理加载数据
    if(value === 'error'){
      getMessage()
      return
    }
    console.log(value)
    editingItem && sendDynamic({
      content: value,
      uuid,
      cardUuid: editingItem.uuid
    }).then((res) => {
      getMessage()
      if (res.code === 0) {
        message.success('评论成功')
      } else {
        message.error('评论失败')
      }
    })
  }

  const delComment = (item) => {
    editingItem && deleteComment({
      uuid: item.uuid || '', // 消息id
      cardUuid: editingItem.uuid // 待办id
    }).then((res) => {
      if (res.code === 0) {
        getMessage()
        message.success('删除成功')
      } else {
        message.error('删除失败')
      }
    }).catch((e) => {
      message.error('删除失败')
    })
  }

  const fetchChangeLog = () => {
    // editingItem && getChangeLog({
    //   uuid: editingItem.uuid || ''
    // }).then((res) => {
    //   if (res.code === 0) {
    //     setChangeLog(res.data.reverse())
    //   } else {
    //     console.log('请求变更记录失败', res)
    //     // message.error('请求变更记录失败')
    //   }
    // }).catch((e) => {
    //   // message.error('请求变更记录失败')
    //   console.error(e)
    // })
  }

  const getMessage = () => {
    // editingItem && getDynamic({
    //   uuid: editingItem.uuid || ''
    // }).then((res) => {
    //   if (res.code === 0) {
    //     if (messageListRef?.current) {
    //       messageListRef.current.scrollTop = messageListRef?.current.scrollHeight
    //     }
    //     // 新评论在前, 但接口没有时间字段, 所以先倒序
    //     setMessageList(res.data.filter(item => item.real_name !== '待办看板助手').reverse())
    //   }
    // })
  }

  const foldUp = (e) =>{
    e.stopPropagation();
    setInputHeight(50)
  }
  const fileChange = (currentFile) => {
    addComment(currentFile.name)
    const maxSize = 10 * 1024 * 1024
    const fileId = uuidv1()

    if (currentFile.size > maxSize) {
      message.error('文件大小不能超过10mb')
    }
    const uploadCallback = (uploadData) => {
      const isJpgOrPng = currentFile.type === 'image/jpeg' || currentFile.type === 'image/png';
      const res = uploadData?.res || {};
      if (res.code === 0) {
        if(isJpgOrPng){
          addComment({
            image2: {
              url: res.data.url
            },
            uuid: fileId
          })
        }else{
          addComment({
            file: {
              filename: currentFile.name,
              size: currentFile.size,
              url: res.data.url
            },
            uuid: fileId
          })
        }
      }
      if(res.code && res.code !== 0){
        message.error('上传失败')
        addComment('error')
      }
    }
    uploadPastePro(currentFile, '/api/chat/group/file/upload', currentFile.name, fileId, uploadCallback, fileId, {})
  }

  useEffect(() => {
    if (messageListRef?.current) {
      messageListRef.current.scrollTop = messageListRef?.current.scrollHeight
    }
  }, [inputHeight])

  useEffect(() => {
    if (messageListRef?.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight
    }
  }, [messageList])

  useEffect(() => {
    document.getElementById('drawer').addEventListener('dragenter', (e) =>{
      e.stopPropagation();
      e.preventDefault();
      setDropFlag(true);
      setInputHeight(150);
    }, false);
    document.getElementById('content').addEventListener('dragleave', (e) =>{
      e.stopPropagation();
      e.preventDefault();
      setDropFlag(false);
      setInputHeight(50);
    }, false);
    document.getElementById('drawer').addEventListener('dragover', (e) =>{
      e.stopPropagation();
      e.preventDefault();
    }, false);
    document.getElementById('drawer').addEventListener('drop', (e) =>{
      e.stopPropagation();
      e.preventDefault();
      setDropFlag(false);
      setInputHeight(50);
    }, false);
    document.addEventListener('drop', (e) =>{
      e.preventDefault()
    }, false)
    document.addEventListener('dragover', (e) => {
      e.preventDefault();
      setDropFlag(false);
      setInputHeight(50);
    }, false)
  }, [])

  useEffect(() => {
    if(dropFlag){
      document.getElementById('comments').addEventListener('drop', (e) =>{
        const transfer = e.dataTransfer;
        if(transfer.files.length){
          fileChange(transfer.files[0]);
          setDropFlag(false);
          setInputHeight(50);
        }
      }, false);
    }
  },[dropFlag])

  function FormContecntLabel ({icon, text, className = ''}) {
    return (
      <div className={`${styles.formContecntLabel} ${className}`}>
        {icon}
        <span className={styles.text}>{text}</span>
      </div>
    )
  }
  const onClick: MenuProps['onClick'] = ({ key }) => {
    if (key == '1') {
    }
  };

  const updateField = (currentKey, newValue) => {
    if (editingItem.title.data) {
      const params = {
        boardid: Number(editingItem.boardid.data.data),
        id: Number(editingItem.id.data.title.slice(1)),
      }
      if (typeof newValue === 'object' && newValue !== null) {
        params[currentKey] = (newValue as any).data
      } else {
        params[currentKey] = newValue
      }
      updateCard(params).then((res) => {
        // console.log(res, 'resres')
        if (res.code === 0) {
          message.info('更新成功')
        } else {
          message.error('更新失败')
        }
      })
    }
  }

  console.log(editingItem, 'editingItemeditingItem')

  return (
    <div className={styles.commentsWrap} style={{minHeight: '50%'}}  onClick={() => {setInputHeight(50)}}>
      <div className={styles.tableDetailBar}>
        <div className={styles.tableDetailBarRollTop}>
          {/* <DefaultUpIcon className={styles.tableDetailBarRollTopIcon} />
          <DefaultDownIcon className={styles.tableDetailBarRollTopIcon} /> */}
        </div>
        <div className={styles.tableDetailOperate}>
          <Dropdown
            menu={{ items, onClick }}
            trigger={['click']}
          >
            <DefaultMoreIcon className={styles.tableDetailBarRollTopIcon} />
          </Dropdown>
          <div className={styles.tableDetailOperateVerticle}></div>
          <span onClick={() => {
            closeDrawer()
          }}>
            <CloseIcon className={styles.tableDetailBarRollTopIcon} />
          </span>
        </div>
      </div>
      <div className={styles.codeModule}>
        {editingItem ? editingItem.id.data.title : ''}
      </div>
      <Tabs defaultActiveKey="1" style={{ height: 'calc(100% - 92px)' }}>
        <Tabs.TabPane tab={'详情'} key="1">
          <Form
            form={form}
            layout='horizontal'
            colon={false}
            labelAlign='left' {...{ labelCol: { span: 5 } }}
          >
            <div className={styles.contentBottom}>
              {
                Object.entries(editingItem).map((item) => {
                  const [key, content] = item
                  if (content.kind === 'custom' && content.data.kind === 'button-cell' && key === 'id') {
                    return <Form.Item
                      name={key}
                      label={
                        <FormContecntLabel
                          text={content.singleCellText}
                          icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />}
                        />
                      }
                    >
                      {content.data.title}
                    </Form.Item>
                  }
                  if (content.kind === 'text') {
                    return <Form.Item
                      name={key}
                      rules={[{ required: true, message: `请输入${content.singleCellText}!` }]}
                      label={<FormContecntLabel
                        text={content.singleCellText}
                        icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
                    >
                      <Input
                        className={styles.backlogTitleInput}
                        bordered={false}
                        placeholder="请输入"
                        defaultValue={content.data}
                        onBlur={(e) => {
                          // console.log('请输入名称', e.target.value)
                          // if (editingItem && e.target.value !== editingItem.title) {
                          //   updateRefreshFun(
                          //     { boardid: editingItem.boardid, title: e.target.value, taskid: editingItem.taskid, id: editingItem.id },
                          //     () => {
                          //       editingItem.title = e.target?.value
                          //       refreshHook && refreshHook(true)
                          //     }
                          //   )
                          // }
                          if (editingItem && e.target.value !== content.data) {
                            updateField(key, e.target.value)
                          }
                        }}
                        maxLength={35}
                      />
                    </Form.Item>
                  }
                  if (content.kind === 'custom' && key === 'description' && content.data.kind === 'button-cell') {
                    return <Form.Item
                      name={key}
                      label={
                        <FormContecntLabel
                          text={content.singleCellText}
                          icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />}
                        />
                      }
                    >
                      <BacklogEditor
                        mode={editingItem ? 'drawer' : 'center'}
                        // 只有有 editingItem 才传递 onConfirm 方法
                        onConfirm={editingItem ? (html: any) => {
                          // if (editingItem && (html !== editingItem?.description)) {
                          //   return updateRefreshFun(
                          //     {
                          //       boardid: editingItem.boardid,
                          //       taskid: editingItem.taskid,
                          //       id: editingItem.id,
                          //       description: html,
                          //     },
                          //     () => {
                          //       editingItem.description = html
                          //       refreshHook && refreshHook(true)
                          //     }
                          //   )
                          // }
                        } : null}
                      />
                    </Form.Item>
                  }
                  if (content.kind === 'custom' && content.data.kind === 'antd-single-select') {
                    return <Form.Item
                      name={key}
                      rules={[{ required: true, message: `请选择${content.singleCellText}!` }]}
                      label={<FormContecntLabel
                        text={content.singleCellText}
                        icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
                    >
                      <BacklogProject
                        //  customLabel 用于当所属项目 field 在表单 body 区域时自定义 label
                        customLabel={(item) => item.name}
                        currentValue={content.data.data}
                        options={content.data.allowedValues || []}
                        onChange={(value, option) => {
                          if (editingItem && value !== content.data) {
                            updateField(key, value)
                          }
                        }}
                        onSearch={(value) => {
                          // searchProjectDebounce({
                          //   key: value
                          // })
                        }}
                      />
                    </Form.Item>
                  }

                  if (content.kind === 'custom' && content.data.kind === 'antd-multi-select') {
                    return <Form.Item
                      name={key}
                      rules={[{ required: true, message: `请选择${content.singleCellText}!` }]}
                      label={<FormContecntLabel
                        text={content.singleCellText}
                        icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
                    >
                      <BacklogProject
                        //  customLabel 用于当所属项目 field 在表单 body 区域时自定义 label
                        customLabel={(item) => item.name}
                        currentValue={content.data.data}
                        options={content.data.allowedValues || []}
                        onChange={(value, option) => {
                          console.log(value, 'valuevaluevalue')
                          if (editingItem && value !== content.data) {
                            updateField(key, value)
                          }
                        }}
                        selectType={'multiple'}
                        onSearch={(value) => {
                          // searchProjectDebounce({
                          //   key: value
                          // })
                        }}
                      />
                    </Form.Item>
                  }
                  if (content.kind === 'custom' && content.data.kind === 'date-picker-cell') {
                    return <Form.Item
                      name={key}
                      label={<FormContecntLabel
                        text={content.singleCellText}
                        icon={<Calendar theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />}
                      />}
                    >
                      <DatePicker
                        size='small'
                        defaultValue={dayjs(content.data.date)}
                        onChange={(data, dateString) => {
                          // if (editingItem && data) {
                          //   updateRefreshFun(
                          //     {
                          //       boardid: editingItem.boardid,
                          //       taskid: editingItem.taskid,
                          //       id: editingItem.id,
                          //       endedAt: data ? data?.format("YYYY-MM-DD") : null,
                          //     },
                          //     () => {
                          //       editingItem.endedAt = data.format('YYYY-MM-DD HH:mm:ss');
                          //       refreshHook && refreshHook(true)
                          //     }
                          //   )
                          // }
                          console.log(data, dateString, 'dateStringdateString')
                          if (editingItem && dateString !== content.data.date) {
                            updateField(key, dateString)
                          }
                        }}
                        clearIcon={false}
                        inputReadOnly={true}
                      />
                    </Form.Item>
                  }
                })
              }
              {/* <Form.Item
                name="code"
                rules={[{ required: true, message: '请选择所属项目!' }]}
                label={
                  <FormContecntLabel
                    text="编号"
                    icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />}
                  />
                }
              >
                123456
              </Form.Item>
              <Form.Item
                name="backlog"
                rules={[{ required: true, message: '请选择所属项目!' }]}
                label={<FormContecntLabel
                  text="标题"
                  icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
              >
                <Input
                  className={styles.backlogTitleInput}
                  bordered={false}
                  placeholder="输入待办标题（必填，8-20字）"
                  onBlur={(e) => {
                    // console.log('请输入名称', e.target.value)
                    // if (editingItem && e.target.value !== editingItem.title) {
                    //   updateRefreshFun(
                    //     { boardid: editingItem.boardid, title: e.target.value, taskid: editingItem.taskid, id: editingItem.id },
                    //     () => {
                    //       editingItem.title = e.target?.value
                    //       refreshHook && refreshHook(true)
                    //     }
                    //   )
                    // }
                  }}
                  maxLength={35}
                />
              </Form.Item>
              <Form.Item
                name="description"
                label={
                  <FormContecntLabel
                    text="描述"
                    icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />}
                  />
                }
              >
                <BacklogEditor
                  mode={editingItem ? 'drawer' : 'center'}
                  // 只有有 editingItem 才传递 onConfirm 方法
                  onConfirm={editingItem ? (html: any) => {
                    // if (editingItem && (html !== editingItem?.description)) {
                    //   return updateRefreshFun(
                    //     {
                    //       boardid: editingItem.boardid,
                    //       taskid: editingItem.taskid,
                    //       id: editingItem.id,
                    //       description: html,
                    //     },
                    //     () => {
                    //       editingItem.description = html
                    //       refreshHook && refreshHook(true)
                    //     }
                    //   )
                    // }
                  } : null}
                />
              </Form.Item>
              <Form.Item
                name="backlogType"
                rules={[{ required: true, message: '请选择所属类型!' }]}
                label={<FormContecntLabel
                  text="类型"
                  icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
              >
                <BacklogType
                  // defaultValue={editingItem ? editingItem.type : blockType}
                  disabled={editingItem ? true : false}
                  onChange={(value) => {
                    console.log('radio checked', value)
                    if (editingItem) {
                      // updateRefreshFun(
                      //   { boardid: editingItem.boardid, type: value, taskid: editingItem.taskid, id: editingItem.id },
                      //   () => {
                      //     editingItem.type = value
                      //     refreshHook && refreshHook(true)
                      //   }
                      // )
                    }
                  }}
              />
              </Form.Item>
              <Form.Item
                name="project"
                rules={[{ required: true, message: '请选择所属项目!' }]}
                label={<FormContecntLabel
                  text="所属项目"
                  icon={<Layers theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
              >
                <BacklogProject
                  //  customLabel 用于当所属项目 field 在表单 body 区域时自定义 label
                  customLabel={(item) => item.name}
                  options={[]}
                  onChange={() => {}}
                  onSearch={(value) => {
                    // searchProjectDebounce({
                    //   key: value
                    // })
                  }}
                />
              </Form.Item>

              <Form.Item
                name="endedAt"
                label={<FormContecntLabel
                  text="截止日期"
                  icon={<Calendar theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />}
                />}
              >
                <DatePicker
                  size='small'
                  onChange={(data, dateString) => {
                    // if (editingItem && data) {
                    //   updateRefreshFun(
                    //     {
                    //       boardid: editingItem.boardid,
                    //       taskid: editingItem.taskid,
                    //       id: editingItem.id,
                    //       endedAt: data ? data?.format("YYYY-MM-DD") : null,
                    //     },
                    //     () => {
                    //       editingItem.endedAt = data.format('YYYY-MM-DD HH:mm:ss');
                    //       refreshHook && refreshHook(true)
                    //     }
                    //   )
                    // }
                  }}
                  clearIcon={false}
                  inputReadOnly={true}
                />
              </Form.Item>

              {<Form.Item
                  name="workingDays"
                  label={<FormContecntLabel
                    text="工时"
                    icon={<Stopwatch theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
                >
                  <InputNumber
                    className={styles.workingDays}
                    size="small"
                    min={0}
                    onBlur={(e) => {
                      // console.log(e.target.value)
                      // if (editingItem && e.target.value) {
                      //   updateRefreshFun(
                      //     {
                      //       boardid: editingItem.boardid,
                      //       taskid: editingItem.taskid,
                      //       id: editingItem.id,
                      //       effort: Number(e.target.value),
                      //     },
                      //     () => {
                      //       editingItem.effort = Number(e.target?.value)
                      //       refreshHook && refreshHook(true)
                      //     }
                      //   )
                      // }
                    }}
                  />
                </Form.Item>
              }

              <Form.Item
                name="tags"
                label={<FormContecntLabel
                  text="模块"
                  icon={<Page theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
              >
                <BacklogTagFormTags
                  boardid={0}
                  options={[]}
                  onOptionEdited={() => {
                    // fetchTags(form.getFieldValue('project'))
                  }}
                  // onSelect={(tagId) => handleCardTagAction('add', tagId)}
                  // onDeselect={(tagId) => handleCardTagAction('delete', tagId)}
                  // onDeleteOption={(res, tagId) => {
                  //   const currentTags = form.getFieldValue('tags')
                  //   if (res.code === 0 && currentTags.includes(tagId)) {
                  //     handleCardTagAction('delete', tagId)
                  //     const newTags = currentTags.filter((item) => item !== tagId)
                  //     form.setFieldsValue({tags: newTags })
                  //   }
                  // }}
                />
              </Form.Item>


              <Form.Item
                name="status"
                rules={[{ required: true, message: '请选择状态!' }]}
                label={<FormContecntLabel
                  text="状态"
                  // icon={<ChartRing theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />}
                  icon={<CopyrightOutlined style={{fontSize: 16, color: "#6A6C6F"}} />}
                />}
              >
                <BacklogFormStatus
                  boardid={form.getFieldValue('project')}
                  options={[]}
                  onOptionEdited={() => {
                    // refreshTag && refreshTag(form.getFieldValue('project'))
                  }}
                  // onDeleteOption={handleStatusOptionDelete}
                  onChange={(value) => {
                    // if (editingItem) {
                    //   updateRefreshFun(
                    //     {
                    //       boardid: editingItem.boardid,
                    //       taskid: editingItem.taskid,
                    //       statusName: String(value),
                    //       id: editingItem.id,
                    //     },
                    //     () => {
                    //       editingItem.statusName = String(value)
                    //       refreshHook && refreshHook(true)
                    //     }
                    //   )
                    // }
                  }}
                />
              </Form.Item>

              <Form.Item
                name="priority"
                label={<FormContecntLabel
                  text="优先级"
                  icon={<Fire theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
              >
                <BacklogPriority
                  onChange={(value) => {
                    // if (editingItem) {
                    //   updateRefreshFun(
                    //     { priority: value },
                    //     () => {
                    //       editingItem.priority = value
                    //       refreshHook && refreshHook(true)
                    //     }
                    //   )
                    // }
                  }}
                />
              </Form.Item>

              <Form.Item
                name="creator"
                rules={[{ required: true, message: '请选择发起人!' }]}
                label={<FormContecntLabel
                  text="发起人"
                  icon={<People theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
              >
                <Select
                  showSearch
                  className={styles.noLeft}
                  defaultActiveFirstOption={false}
                  showArrow={false}
                  filterOption={false}
                  notFoundContent={null}
                  bordered={false}
                  placeholder="搜索成员"
                  onSearch={(value) => {
                    // searchCreatorUserDebounce({ key: value })
                  }}
                  onBlur={() => {
                    // searchCreatorUserDebounce({
                    //   key: ''
                    // })
                  }}
                  onChange={async (value) => {
                    // if (editingItem) {
                    //   // ?? 修改发起人, 调用添加接口, 调用删除接口, 不走updateCard接口
                    //   const data = { id: editingItem.id, newuserid: [value] }
                    //   Promise.all([deleteCreator(data), addCreator(data)]).then(resList => {
                    //     if (resList[0].code === 0 && resList[1].code === 0) {
                    //       refreshHook && refreshHook(true)
                    //     } else {
                    //       throw new Error("修改发起人失败");
                    //     }
                    //   }).catch(() => {
                    //     message.error('修改发起人失败')
                    //     // todo 接口还没有 from_users_info 字段, 先用 owner_user_name fallback
                    //     const fromUserId = editingItem?.from_users_info?.length > 0 ? editingItem?.from_users_info[0].userid : editingItem.owner_user_name
                    //     form.setFieldsValue({ creator: fromUserId })
                    //   })
                    // }
                  }}
                >
                  {
                    [].map((item: any) => (
                      <Select.Option value={item.id || item.uid} >
                        <Space size={4} align='baseline'>
                          {
                            item.avatar &&
                            <Avatar shape='square' src={process.env.REACT_APP_FILEPATH + item.avatar} size={18} />
                          }
                          {item.nick || item.name}
                        </Space>
                      </Select.Option>
                    ))
                  }
                </Select>
              </Form.Item>

              <Form.Item
                name="member"
                style={{
                  marginRight: '-11px'
                }}
                label={<FormContecntLabel
                  text="执行人"
                  icon={<Peoples theme="outline" size="16" fill=" rgba(16, 16, 16, 0.4)" />} />}
                  >
                <Select
                  className={styles.executorLabel}
                  mode="multiple"
                  bordered={false}
                  placeholder="搜索成员"
                  optionFilterProp="children"
                  // tagRender={tagRender}
                  dropdownRender={(menu) => (
                    <>
                      <div className={styles.executorTop}>
                        {`已选 ${form.getFieldValue('member')?.length || 0} 人`}
                      </div>
                      {menu}
                    </>
                  )}
                  filterOption={false}
                  onChange={(value: any, option) => {
                    // console.log(value, 'valuevaluevaluevalue', option)
                    // let fetch_accept_users = ''
                    // if (value.length) {
                    //   value.map((item, key) => {
                    //     // fetch_accept_users[key] = String(item)
                    //     if (key === 0) {
                    //       fetch_accept_users = fetch_accept_users + item
                    //     } else {
                    //       fetch_accept_users = fetch_accept_users + ',' + item
                    //     }
                    //   })
                    // }
                    // let accept_users_info = []
                    // option.map((item, dex) => {
                    //   accept_users_info.push({
                    //     userid: item.value,
                    //     name: item.children
                    //   })
                    // })
                    // if (editingItem) {
                    //   const deleteArr = []

                    //   currentMember.map((item) => {
                    //     const index = value.indexOf(item)
                    //     if (index === -1) {
                    //       deleteArr.push(item)
                    //     }
                    //   })
                    //   if (deleteArr.length) {
                    //     deleteUser({
                    //       id: editingItem.id,
                    //       newuserid: deleteArr
                    //     }).then((res) => {
                    //       console.log(res, 'truetruetrue')
                    //       if (res.code === 0) {
                    //         message.info('更新成功!')
                    //       } else {
                    //         message.error('内容未有变化，更新失败!')
                    //       }
                    //     }).catch((err) => {
                    //       message.error('内容未有变化，更新失败!')
                    //     })
                    //   } else {
                    //     addUser({
                    //       id: editingItem.id,
                    //       newuserid: value
                    //     }).then((res) => {
                    //       if (res.code === 0) {
                    //         message.info('更新成功!')
                    //       } else {
                    //         message.error('内容未有变化，更新失败!')
                    //       }
                    //     }).catch((err) => {
                    //       message.error('内容未有变化，更新失败!')
                    //     })
                    //   }

                    //   currentMember = value

                    //   editingItem.accept_users = fetch_accept_users
                    //   editingItem.accept_users_info = accept_users_info
                    //   refreshHook(true)
                    // }
                  }}
                  showSearch={true}
                  onSearch={(value) => {
                    // searchDataDebounce({
                    //   key: value
                    // })
                  }}
                  onBlur={() => {
                    // searchDataDebounce({
                    //   key: ''
                    // })
                  }}
                >
                {
                    [].map((item) => (
                      <Option value={Number(item.uid || item.id)} key={item.id}>
                        <div className={styles.memberContent}>
                          {
                            item.avatar &&
                            <Avatar shape='square' src={process.env.REACT_APP_FILEPATH + item.avatar} size={16} />
                          }
                          {item.real_name}
                        </div>
                        </Option>
                    ))
                  }
                </Select>
              </Form.Item> */}
            </div>
          </Form>
        </Tabs.TabPane>

        <Tabs.TabPane tab={`评论 ${messageList.length > 0 ? messageList?.length : ''}`} key="2" style={{position: 'relative'}}>
          {
            dropFlag && <div className={styles.dropBox} id='comments'>
              粘贴或拖拽到这里
            </div>
          }
          <UploadArea
            style={{ height: inputHeight }}
            className={styles.chatAreaWrapperInput}
            onClick={(e) => {
              e.stopPropagation();
              setInputHeight(150)
            }}
            onChange={addComment}
          >
            <InputArea inputHeight={inputHeight} onEnter={addComment} messageList={messageList} foldUp={foldUp}/>
          </UploadArea>

          <List
            bordered={false}
            dataSource={messageList}
            renderItem={item => {
              const { timestamp, real_name, avatar } = item
              const content = parseContent(item.content)
              return (
                <List.Item className={styles.commentItem}>
                  <div className={styles.info}>
                    <Avatar shape='square' src={process.env.REACT_APP_FILEPATH + avatar} size={40} />
                    <span className={styles.text}>{real_name}</span>
                    <span>
                      {moment(timestamp*1000).format('YYYY-MM-DD HH:mm')}
                    </span>
                  </div>

                  <div className={styles.content}>
                    {content}
                    {!item.loadFlag && <Popconfirm
                      placement='topLeft'
                      title="确认删除?"
                      okText="确定"
                      cancelText="取消"
                      onConfirm={(e) => {
                        e.stopPropagation()
                        delComment(item)
                      }}
                      onCancel={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                      }}
                    >

                      <Delete className={styles.delete} theme="outline" size="14" fill="#333" />
                    </Popconfirm>}
                  </div>

                </List.Item>
              )
            }}
          />

        </Tabs.TabPane>

        <Tabs.TabPane tab={`历史 ${changeLog.length > 0 ? changeLog?.length : ''}`} key="3">
          <List
            bordered={false}
            size='large'
            dataSource={changeLog}
            renderItem={item => (
              <List.Item className={styles.chanlogItem} style={{ border: 'none' }}>
                <Avatar shape='square' src={process.env.REACT_APP_FILEPATH + item.avatar} size={22} />

                <Typography.Text ellipsis className={styles.text} title={JSON.parse(item.content)?.title || ''}>
                  {JSON.parse(item.content)?.title || ''}
                </Typography.Text>

                <span>
                  {moment(item.timestamp * 1000).format('YYYY-MM-DD HH:mm')}
                </span>
              </List.Item>
            )}
          />
        </Tabs.TabPane>
      </Tabs>

    </div>
  )
}

export default TableDetail

const parseContent: (v: any) => any = (contentString) => {
  try {
    const content = parseMessage(JSON.parse(contentString))
    return content
  } catch (error) {
    console.error(error)
    return null
  }
}


// singleMessage 复制来的代码, 收在一起方便使用, 没有改动
const parseMessage = (item) => {

  const recursionDom = (dynomicItem) => {
    let currentDomChild = []
    dynomicItem.map((itemChild, key) => {
      let currentChild = null
      if (itemChild.children) {
        currentChild = recursionDom(itemChild.children)
      }
      if (elementDictionarie[itemChild.type]) {
        currentDomChild.push(ElementDom({ children: currentChild || itemChild.text, element: itemChild }))
      } else {
        currentDomChild.push(Leaf({ children: currentChild || itemChild.text, leaf: itemChild }))
      }
    })

    return currentDomChild
  }

  const messageContent = (msg) => {
    let domArray = []
    if (msg.message) {
      const message = msg.message
      if (message && message.length > 0) {
        message.map((item) => {
          let currentDom = []
          if (item.children && item.children.length > 0) {
            currentDom.push(recursionDom(item.children))
          }

          domArray.push(ElementDom({ children: currentDom, element: item }))
        })
      }
    } else {
      // FIXME 为了兼容旧逻辑
      const enumerate = Object.keys(elementDictionarie)
      let currentType = null

      for (let i of enumerate) {
        if (msg[i]) {
          currentType = i
          break;
        }
      }
      if (currentType) {
        domArray.push(elementDictionarie[currentType](null, msg[currentType], msg))
      }
    }

    return domArray
  }

  return messageContent(item)
}
