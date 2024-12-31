import React, { useEffect, useState, useMemo, useRef } from 'react'
import { Input, Button, Menu, Dropdown, Popconfirm, List,
  Empty, Divider, Skeleton, message, InputRef } from 'antd'
import CardSingleBox from './cardSingle'
import InfiniteScroll from 'react-infinite-scroll-component'
import { AlarmClock, HandRight, MoreOne, Plus } from '@icon-park/react';
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import {
  addStatusList,
  deleteStatusList, updateStatusList, deleteBlock,
  updateCardInfo
} from '../../services/project/block';
import style from './groupDragCardPage.less'

interface GroupDragCardPageProps {
  boardid: number,
  setShowDrawer: React.Dispatch<React.SetStateAction<boolean>>,
  seteditFlag: React.Dispatch<React.SetStateAction<boolean>>,
  seteditingItem: React.Dispatch<React.SetStateAction<any>>,
  cardBlockList: any[],
  setCardBlockList: React.Dispatch<React.SetStateAction<any[]>>,
  getCardDataUse: (params?: {
    [key: string]: any;
  } | undefined) => void,
  fetchStatusList: () => void
}

const statusList = [2, 3, 9, 20]


const GroupDragCardPage: React.FC<GroupDragCardPageProps> = (props) => {
  const { boardid, setShowDrawer, seteditFlag, getCardDataUse,
    seteditingItem, cardBlockList, setCardBlockList, fetchStatusList } = props
  const [newGroup, setNewGroup] = useState('')
  const [showInput, setShowInput] = useState<string>('')
  const [editStatusKey, setEditStatusKey] = useState<number | null>(null)
  const [additionStatus, setAdditionStatus] = useState(false)
  const refStatusInput = useRef<InputRef>(null!);
  const menu = (editKey: number, nowTitle: string, status, key: number) => (
    <Menu onClick={({ item, key, keyPath, domEvent }) => {
      console.log(item, key, keyPath, domEvent, '点击menu', editKey, nowTitle, status)
      if (key === 'reset') {
        setEditStatusKey(editKey)
        setShowInput(nowTitle)
      }
    }}>
      <Menu.Item key='reset'>重命名</Menu.Item>
      <Popconfirm
        title="确定删除?"
        onConfirm={() => {
          deleteStatusList({ id: editKey }).then((res) => {
            if (res.code === 0) {
              message.info('删除成功!')
              cardBlockList.splice(key, 1)
              setCardBlockList(cardBlockList.concat([]))
            }
          })
        }}
        okText="确定"
        cancelText="取消"
      >
        <Menu.Item key='delete'>删除列表</Menu.Item>
      </Popconfirm>
    </Menu>
  )

  useEffect(() => {
    getCardDataUse()
  }, [])

  useEffect(() => {
    if (editStatusKey && refStatusInput.current) {
      refStatusInput.current.focus()
    }
  }, [editStatusKey])

  const onDragEnd = (result) => {
    const { source, destination } = result
    console.log(source, destination, 'destinationdestination', result)
    const destinationObject = cardBlockList[Number(destination.droppableId)]
    const sourceObject = cardBlockList[Number(source.droppableId)]
    updateCardInfo({
      boardid: boardid,
      taskid: sourceObject.cards[source.index].taskid,
      statusName: destinationObject.statuslist.title,
      id: sourceObject.cards[source.index].id,
    }).then((res) => {
      if (res.code === 0) {
        let sourceArr = sourceObject?.cards
        let destinationArr = destinationObject?.cards
        sourceObject.index.total = sourceObject.index.total - 1
        destinationObject.index.total = destinationObject.index.total + 1
        destinationArr?.splice(Number(destination.index), 0, sourceArr[Number(source.index)])
        sourceArr?.splice(Number(source.index), 1)
        console.log(cardBlockList, 'destinationdestination')
        setCardBlockList(cardBlockList.concat([]))
      }
    })
  }

  const deleteNode = (item, checkOut) => {
    console.log(item, 'itemitemitemitem', checkOut)
    deleteBlock({
      boardcardid: item.id,
    }).then((res) => {
      if (res.code === 0) {
        // deleteNodeFun(item.id)
      }
    })
 }

 console.log(cardBlockList, 'cardBlockListcardBlockList')
  return <div className={style.groupDragCardPageOut}>
    <div className={style.groupDragCardList}>
      {/* @ts-ignore */}
      <DragDropContext onDragEnd={onDragEnd}>
        {
          cardBlockList.map((item, key) => (
            // @ts-ignore
            <Droppable key={key} droppableId={`${key}`}>
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className={style.groupDragCardSingle}
                  // style={getListStyle(snapshot.isDraggingOver)}
                >
                  <div className={style.groupDragSticky}>
                    {
                      editStatusKey && editStatusKey === item.statuslist.id ?
                        <Input
                          placeholder="输入状态名"
                          ref={refStatusInput}
                          style={{
                            marginBottom: '10px'
                          }}
                          onChange={(e) => {
                            setShowInput(e.target.value)
                          }}
                          value={showInput}
                          onBlur={() => {
                            if (!showInput) {
                              message.warning('状态名不能为空!')
                              setShowInput(cardBlockList[key].statuslist.title)
                              setEditStatusKey(null)
                              return
                            }
                            if (showInput !== item.statuslist.title) {
                              updateStatusList({ id: item.statuslist.id, title: showInput }).then((res) => {
                                if (res.code === 0) {
                                  cardBlockList[key].statuslist.title = showInput
                                  setCardBlockList(cardBlockList.concat([]))
                                }
                              })
                            }
                            setEditStatusKey(null)
                          }}
                        />
                      :
                        <div className={style.operateBar}>
                          <span
                            onClick={() => {
                              if (!statusList.includes(item.statuslist.status)) {
                                setEditStatusKey(item.statuslist.id)
                                setShowInput(item.statuslist.title)
                              }
                            }}
                            style={{ width: 200, cursor: 'pointer' }}
                          >
                            {item.statuslist.title}&nbsp;({item.index.total})
                          </span>
                          {
                            !statusList.includes(item.statuslist.status) &&
                            <span>
                              <Dropdown overlay={menu(item.statuslist.id, item.statuslist.title, item.statuslist.status, key)} placement="bottomCenter">
                                <MoreOne theme="outline" size="20" fill="#333"/>
                              </Dropdown>
                            </span>
                          }
                        </div>
                    }
                    <div className={style.addBlock} onClick={() => {
                      setShowDrawer(true)
                    }}>
                      <div className={style.addBlockInner}>
                        <div className={style.addBlockIcon}><Plus theme="outline" size="18" fill="#333"/></div>
                        <div className={style.addBlockText}>添加待办</div>
                      </div>
                    </div>
                  </div>
                  <div id='scrolFiniteDivNodeList' className={style.cardListViewSingleWrapper}>
                    <InfiniteScroll
                      dataLength={item.cards}
                      next={() => getCardDataUse({ statusName: item.statuslist.title, page: item.index.page + 1 })}
                      hasMore={item.cards.length < item.index.total}
                      loader={<Skeleton paragraph={{ rows: 3 }} />}
                      endMessage={<Divider plain>没有更多了</Divider>}
                      scrollableTarget="scrolFiniteDivNodeList"
                      pullDownToRefreshThreshold={100}
                      style={{marginRight: 6}}
                    >
                      {
                        item.cards && item.cards.map((itemCard, index) => (
                          // @ts-ignore
                          itemCard && <Draggable
                            key={itemCard?.id}
                            draggableId={String(itemCard?.id)}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                className={style.cardBlockWrapper}
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                // style={getItemStyle(
                                //   snapshot.isDragging,
                                //   provided.draggableProps.style
                                // )}
                                onClick={(e) => {
                                  console.log(itemCard, 'itemCarditemCarditemCard')
                                  seteditFlag(true)
                                  seteditingItem(itemCard)
                                  e.preventDefault()
                                  e.stopPropagation()
                                }}
                              >
                                <CardSingleBox cardItemn={itemCard} deleteNode={deleteNode} />
                              </div>
                            )}
                          </Draggable>
                        ))
                      }
                    </InfiniteScroll>
                  </div>
                </div>
              )}
            </Droppable>
          ))
        }
      </DragDropContext>
      <div className={style.groupDragCardSingle}>
        {
          additionStatus ?
            <div>
              <Input placeholder="请输入分组名称" onChange={(e) => {
                setNewGroup(e.target.value)
              }} />
              <div className={style.buttonPosition}>
                <Button type="primary" onClick={() => {
                  console.log('resresresresres')
                  addStatusList({ boardid, title: newGroup, sequence: 1 }).then((res) => {
                    if (res.code === 0) {
                      setNewGroup('')
                      setAdditionStatus(false)
                      getCardDataUse()
                      fetchStatusList()
                      message.info('添加成功')
                    }
                  })
                }}>确定</Button>
                &nbsp;
                <Button onClick={() => {
                  setAdditionStatus(false)
                }}>取消</Button>
              </div>
            </div>
          :
            <div className={style.addBlockButton} onClick={() => {
              setAdditionStatus(true)
            }}>
              <Plus style={{ verticalAlign: 'middle', display: 'inline-block', marginTop: 2 }} theme="outline" size="18" fill="#333" />
              <div className={style.addBlockText}>新建分组</div>
            </div>
        }
      </div>
    </div>
  </div>
}

export default GroupDragCardPage
