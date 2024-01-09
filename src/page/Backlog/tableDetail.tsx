import React, { useEffect, useState, useRef } from 'react'
import InputArea from './Conversation/inputArea'
import { sendDynamic, getDynamic, deleteComment, getChangeLog } from '../../services/project/block'
import { v1 as uuidv1 } from 'uuid';
import { Avatar, List, message, Tabs, Typography, Popconfirm } from 'antd';
import {Leaf, ElementDom, elementDictionarie, uploadPastePro } from '../../utils/help'
import { Delete } from '@icon-park/react';
import UploadArea from './uploaderArea';
import moment from 'moment';
import styles from './tableDetail.less';
import { DefaultUpIcon, DefaultDownIcon, SecondaryUpIcon, SecondaryDownIcon, DefaultMoreIcon, CloseIcon } from 'src/components/common/Icons'

type ChatAreaProps = {
  editingItem: { [key: string]: any },
  commentFreshFlag,
}

const TableDetail: React.FC<ChatAreaProps> = (props) => {
  const [inputHeight, setInputHeight] = useState(50)
  const [dropFlag, setDropFlag] = useState(false)
  const [messageList, setMessageList] = useState([])
  const [changeLog, setChangeLog] = useState([])
  const messageListRef = useRef<HTMLDivElement>(null!)
  const { editingItem, commentFreshFlag } = props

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

  return (
    <div className={styles.commentsWrap} style={{minHeight: '50%'}}  onClick={() => {setInputHeight(50)}}>
      <div className={styles.tableDetailBar}>
        <div className={styles.tableDetailBarRollTop}>
          <DefaultUpIcon className={styles.tableDetailBarRollTopIcon} />
          <DefaultDownIcon className={styles.tableDetailBarRollTopIcon} />
        </div>
        <div className={styles.tableDetailOperate}>
          <DefaultMoreIcon className={styles.tableDetailBarRollTopIcon} />
          <div className={styles.tableDetailOperateVerticle}></div>
          <CloseIcon className={styles.tableDetailBarRollTopIcon} />
        </div>
      </div>
      <div className={styles.codeModule}>
        {editingItem ? "#" + editingItem.id : ''}
      </div>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab={'详情'} key="1">
          1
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
