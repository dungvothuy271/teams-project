import React, { useState, useEffect, useRef, useMemo } from 'react';
import { HandRight, ViewGridList, Down, ApplicationEffect, Help, Delete, AlarmClock,
  Rss, Fire, Peoples, Filter, People, FileAddition, Right, SortAmountUp, SortAmountDown } from '@icon-park/react';
import {
  Layout, Tooltip, List, Select, Skeleton,
  Divider, message, Drawer, Modal, Button, Input, Tree,
  Checkbox, Popover, Popconfirm, Row, Col
} from 'antd';
import { parse } from 'qs';
import InfiniteScroll from 'react-infinite-scroll-component';
import styles from './ProjectInformation.less';
import { memberList } from '../../services/project/block';
import { MessageOutlined, FileAddOutlined, RightOutlined,
  LayoutOutlined, CopyrightOutlined,SearchOutlined,EditOutlined} from '@ant-design/icons';
import classnames from 'classnames'
import moment from 'moment';
import { deleteCard, getallList, getStatusList, getTag, getCardData, getCardEdit, getProjectTaskDetail } from '../../services/project/block';
import { debounce, throttle } from 'lodash'
import { useLocation } from 'react-router-dom'
import BacklogComponent from './backlogComponent'
import Comment from './comments'
import GroupDragCardPage from './groupDragCardPage'
import GroupTablePage from './groupTablePage'
import { Helmet } from "react-helmet";
import svg from './searchSvg'
import Icon from '@ant-design/icons';
const { Sider, Content } = Layout;
const { Search } = Input;
const { TreeNode } = Tree;
const { Option } = Select;

type AllField = {[key:string]: any}

interface Props {
}


const numDefault = 20
const token = JSON.parse(localStorage.getItem('token') as string)

const gradeOption =  [
  { label: 'P1', value: 1, style: {color: '#EB4100'}, color: '#EB4100' },
  { label: 'P2', value: 2, style: {color: '#FF7D2D'}, color: '#FF7D2D' },
  { label: 'P3', value: 3, style: {color: '#FABE1E'}, color: '#FABE1E' },
  { label: 'P4', value: 4, style: {color: '#CACACA'}, color: '#CACACA' },
  // { label: 'P5', value: 5, style: {color: '#429EE5'}, color: '#429EE5' },
  // { label: 'P6', value: 6, style: {color: '#9199AA'}, color: '#9199AA' },
];

const overdueOption = [
  '已逾期', '即将逾期', '未逾期', '未设置逾期时间'
]

const listType = ['列表视图', '看板视图', '表格视图']

const listSort = ['默认排序', '截止日期', '创建日期']

const saveFilterDynomic = {
  saveFilter: null
}
const now = (new Date()).valueOf()
let currentBoardid = null

// let key = ''



const ProjectInformation: React.FC<Props> = (props) => {

  const location = useLocation()
  console.log(location, "locationlocation")
  const query: any = parse(location.search, {ignoreQueryPrefix: true}) || {}
  let backLogType: AllField = {}

  try {
    backLogType = JSON.parse(localStorage.getItem('backlogType') || '{}')
  } catch (e) {
    console.log(e)
  }
  const filterStr = localStorage.getItem('saveFilter') || '{}'
  const filterObj = JSON.parse(filterStr)

  // let boardid = query?.boardid ? Number(query?.boardid) : null
  const project_taskid = query?.project_taskid ? Number(query?.project_taskid) : 0
  // const group_id = query?.group_id ? Number(query?.group_id) : null
  // const regionid = query?.regionid ? Number(query?.regionid) : null
  const cardid = query?.cardid ? Number(query?.cardid) : 0
  const queryData = {
    boardid: query?.boardid ? Number(query?.boardid) : null,
    name: query?query.name: null
  }

  const [boardid, setboardid] = useState<number>(query?.boardid ? Number(query?.boardid) : 0);
  const [group_id, setgroup_id] = useState<number>(query?.group_id ? Number(query?.group_id) : 0);
  const [regionid, setregionid] = useState<number>(query?.regionid ? Number(query?.regionid) : 0);
  const [page, setpage] = useState<number>(1);
  const [total, settotal] = useState<number>(20);
  const [rightStatus, setrightStatus] = useState<number>(0);
  const [category, setcategory] = useState<string>('微任务');
  const [backlogList, setbacklogList] = useState<any[]>([]);
  const [editFlag, seteditFlag] = useState<boolean>(false);
  const [editingItem, seteditingItem] = useState<any>(null);
  const [editBatchFlag, seteditBatchFlag] = useState<boolean>(false);
  const [editingItems, seteditingItems] = useState<any[]>([]);
  const [addFlag, setaddFlag] = useState<boolean>(false);
  // const [ifInfo, setifInfo] = useState<boolean>(false);
  const [key, setkey] = useState<string>('');
  const [mouseOverId, setMouseOverId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [leftTree, setleftTree] = useState<any[]>([]);
  const [defaultTreeKey, setdefaultTreeKey] = useState<any[]>([]);
  const [showDrawer, setShowDrawer] = useState<boolean>(false)
  const [isDownSort, setIsDownSort] = useState<boolean>(true)
  const [createBacklogOpen, setCreateBacklogOpen] = useState<boolean>(false)
  const [memberListArr, setMemberListArr] = useState<any[]>([])
  const [filterFetchObj, setFilterFetchObj] = useState<{[key: string]: any}>({})
  const [tagsList, setTagsList] = useState<AllField[]>([])
  const [statusMapList, setStatusMapList] = useState<any[]>([])
  const [listTypeKey, setListTypeKey] = useState(backLogType.listType || 0)
  const [listSortKey, setListSortKey] = useState(backLogType.listSort || 0)
  const [cardBlockList, setCardBlockList] = useState<any[]>([])
  const [judgeCard, setJudgeCard] = useState(false)
  const [blockType, setBlockType] = useState(backLogType.type || '微任务')

  // 由于旧代码 editingItem 没有遵循不可变数据, 导致无法触发 comment 重新请求changeLog, 所以设个flag
  const [commentFreshFlag ,setCommentFreshFlag] = useState<number>(0)
  // const { mainDataFlow } = useSelector<{ mainDataFlow: any }, any>(
  //   ({ mainDataFlow }) => ({ mainDataFlow }),
  //   shallowEqual
  // );
  // const { globalAddtion } = mainDataFlow

  // useEffect(() => {
  //   if (globalAddtion === 'backlog') {
  //     load({ ...filterFetchObj, page: 1 })
  //   }
  //   dispatch({
  //     type: 'mainDataFlow/saveAllState',
  //     payload: {
  //       globalAddtion: ''
  //     }
  //   })
  // }, [globalAddtion])

  const popoverContent = useMemo(() => {
    const popoverDom: JSX.Element[] = []

    listType.map((item, key) => {
      popoverDom.push(<div key={key}>
        <p
          onClick={() => {
            setListTypeKey(key)
            setJudgeCard(key >= 1 ? true : false)
            localStorage.setItem('backlogType', JSON.stringify({ type: blockType, listType: key }))
          }}
          style={{ cursor: 'pointer', marginBottom: '0px', color: listTypeKey === key ? '#4388FF' : '#333333' }}
        >{item}</p>
      </div>)
    })

    return popoverDom
  }, [listTypeKey])

  const popoverSortContent = useMemo(() => {
    const popoverDom: JSX.Element[] = []
    listSort.map((item, key) => {
      popoverDom.push(<div key={key}>
        <p
          onClick={() => {
            setListSortKey(key)
            // setJudgeCard(key >= 1 ? true : false)
            localStorage.setItem('backlogType', JSON.stringify({ type: blockType, listSort: key }))
          }}
          style={{ cursor: 'pointer', marginBottom: '0px', color: listSortKey === key ? '#4388FF' : '#333333' }}
        >{item}</p>
      </div>)
    })

    return popoverDom
  }, [listSortKey])

  useEffect(()=>{
    debounceSearch('');
  },[listSortKey])

  const getCardDataUse = (params?: { [key: string]: any }) => {
    if (boardid) {
      getCardData({
        boardid,
        page: 1,
        num: 10,
        type: blockType,
        ...params,
      }).then((res) => {
        console.log(res, 'getCardDatagetCardDatagetCardDatagetCardData')
        if (res.code === 0) {
          if (params?.statusName) {
            const replaceIndex = cardBlockList.findIndex((item) => item.statuslist.title === params?.statusName)
            if (replaceIndex !== -1 && res.data && res.data.length) {
              cardBlockList[replaceIndex].cards = cardBlockList[replaceIndex].cards.concat(res.data[0].cards)
              cardBlockList[replaceIndex].index = res.data[0].index
              console.log(cardBlockList, res.data[0], replaceIndex, 'replaceIndexreplaceIndex')
              setCardBlockList(cardBlockList.concat([]))
            }
          } else {
            setCardBlockList(res.data)
          }
        }
      })
    }
  }

  // useEffect(() => {
  //   const backLogType = localStorage.getItem('backlogType')

  //   if (backLogType) {
  //     setBlockType(backLogType)
  //   }
  // }, [])

  useEffect(() => {
    // console.log('useeffect getProjectTaskDetail===','boardid===' ,boardid, 'cardid===',cardid,'taskid===',project_taskid,
    // 'filterObj===',filterObj, 'backlogType===',blockType, 'listTypeKey===',listTypeKey,'filterFetchObj===',filterFetchObj)
    if (!boardid) {
      if (project_taskid) {
        const params = {
          project_taskid:project_taskid,
        }
        getProjectTaskDetail(params).then((res) => {
          console.log('获取项目详情返回===',res, params)
          if (res.code === 0 && res.data) {
            setboardid(res.data.boardid)
            setgroup_id(res.data.group_id)
            setregionid(res.data.regionid)
          }
        }).catch((err) => {
          console.log(err)
        })
      }
    }
  }, [boardid])

  useEffect(() => {
    // console.log('useeffect setFilterFetchObj===','boardid===' ,boardid, 'cardid===',cardid,'taskid===',project_taskid,
    // 'filterObj===',filterObj, 'backlogType===',blockType, 'listTypeKey===',listTypeKey,'filterFetchObj===',filterFetchObj)
    if ((filterObj.constructor != Object || Object.keys(filterObj).length <= 1) || ((currentBoardid && currentBoardid !== boardid) || (boardid !== filterObj.boardid))) {
      // load({ page: 1 })
      setFilterFetchObj({})
    } else {
      setFilterFetchObj(filterObj)
    }
    // project_taskid && addCardFilter({ boardid: project_taskid }).then((res) => {
    //   console.log(res, 'addCardFilteraddCardFilteraddCardFilteraddCardFilter')
    // })
    boardid && getTag({ id: boardid }).then((res) => {
      if (res.code === 0) {
        setTagsList(res.data)
      }
    })
    fetchStatusList()

    currentBoardid = boardid
  }, [boardid])

  useEffect(() => {
    // console.log('useeffect group_id===','boardid===' ,boardid, 'cardid===',cardid,'taskid===',project_taskid,
    // 'filterObj===',filterObj, 'backlogType===',blockType, 'listTypeKey===',listTypeKey,'filterFetchObj===',filterFetchObj)
    group_id && fetchUserList({ group_id })
  }, [group_id])

  const fetchStatusList = (boardidPram?: number) => {
    console.log('getStatusListgetStatusListgetStatusList', boardid)
    if (boardid) {
      return getStatusList({ id: boardidPram || boardid }).then((res) => {
        if (res.code === 0) {
          setStatusMapList(res.data)
        }
        return res
      })
    }
  }

  useEffect(() => {
    // console.log('useeffect refreshHook===','boardid===' ,boardid, 'cardid===',cardid,'taskid===',project_taskid,
    // 'filterObj===',filterObj, 'backlogType===',blockType, 'listTypeKey===',listTypeKey,'filterFetchObj===',filterFetchObj)
    if (boardid) {
      if (saveFilterDynomic.saveFilter) {
        refreshHook()
      }
      console.log(filterFetchObj, 'filterFetchObjfilterFetchObj', saveFilterDynomic.saveFilter)
      saveFilterDynomic.saveFilter = filterFetchObj
      if (saveFilterDynomic.saveFilter) {
        localStorage.setItem('saveFilter', JSON.stringify(saveFilterDynomic.saveFilter || ''))
      }
    }
  }, [filterFetchObj,boardid])

  useEffect(() => {
    // console.log('useeffect getCardEdit===','boardid===' ,boardid, 'cardid===',cardid,'taskid===',project_taskid,
    // 'filterObj===',filterObj, 'backlogType===',blockType, 'listTypeKey===',listTypeKey,'filterFetchObj===',filterFetchObj)
    // if (filterObj.constructor === Object && Object.keys(filterObj).length !== 0 &&  boardid === filterObj.boardid) {
    //   console.log(filterObj, 'filterObjfilterObj', filterObj.constructor, Object.keys(filterObj).length)
    //   // load({ ...filterObj, page: 1 })
    //   setFilterFetchObj(filterObj)
    // } else {
    //   load({ ...filterObj, page: 1 })
    // }
    getCard();
    // window.addEventListener('beforeunload', (event) => {
    //   if (saveFilterDynomic.saveFilter) {
    //     localStorage.setItem('saveFilter', JSON.stringify(saveFilterDynomic.saveFilter || ''))
    //   }
    // })

    // return () => {
    //   if (saveFilterDynomic.saveFilter) {
    //     localStorage.setItem('saveFilter', JSON.stringify(saveFilterDynomic.saveFilter || ''))
    //   }
    // }
  }, [])

  const getCard = (item?: { [key: string]: any }) =>{
    const card_id = item?item.id:cardid;
    if (card_id) {
      getCardEdit({ id: card_id }).then((res) => {
        console.log('卡片详情返回===',res)
        if (res.code === 0) {
          if (res.data.type != blockType) {
            setBlockType(res.data.type)
            localStorage.setItem('backlogType', JSON.stringify({ listType: listTypeKey, type: res.data.type, listSort: listSortKey }))
            if (listTypeKey === 1) {
              getCardDataUse({ ...filterObj, type: res.data.type })
            } else {
              load({ ...filterObj, page: 1, type: res.data.type })
            }
            seteditFlag(true)
            seteditingItem(res.data)
          } else {
            seteditFlag(true)
            seteditingItem(res.data)
          }
        }
      })
    }
  }

  const refreshHook = (savePage?: boolean) => {
    setCommentFreshFlag(commentFreshFlag+1)
    if (listTypeKey === 1) {
      getCardDataUse()
    } else {
      load({ ...filterFetchObj, page: 1 })
    }
  }

  const load = (parmState?: Record<string | number | symbol, any>) => {
    if (loading) {
      return
    }
    setLoading(true)
    console.log('传入load里的', parmState,'filterFetchObj===',filterFetchObj, 'rightStatus===', rightStatus, page)
    // const reqRightItem = dealRightItem(rightStatus, rightMent)
    let params = {
      project_taskid: project_taskid,
      num: numDefault,
      page,
      key,
      type: blockType,
      sort_by: listSortKey === 0?'priority':listSortKey === 1?'endedAt':'createdAt',
      sort: isDownSort?'desc':'asc',
      ...filterFetchObj,
      boardid
      // ...reqRightItem
    };

    params = parmState ? { ...params, ...parmState } : params
    console.log('右侧load上传的参数', params)

    getallList(params).then(async (res) => {
      if (res.data.res) {
        // addParam(res.data.res)
        setpage(params.page + 1)
        if (params.page === 1) {
          setbacklogList(res.data.res);
        } else {
          setbacklogList(backlogList.concat(res.data.res));
        }
        settotal(res.data.index.total);
        setLoading(false)
      } else {
        setpage(1)
        setbacklogList([]);
        settotal(res.data.index.total);
        setLoading(false)
      }
    }).catch((err) => {
      console.log(err)
      setpage(1)
      setLoading(false)
    });
  };

  //编辑
  const editBacklog = (flag, item) => {
    console.log('右键编辑', item)
    // if(item.uuid==undefined){
    // 	message.error('请先保存草稿！')
    // }else{
    seteditingItem(item);
    seteditingItems([]);

    // setThreadConversation({
    //   id: item.group_id,
    //   cid: 'group_' + item.group_id,
    //   name: item.category,
    //   avatar: item.avatar,
    //   unread: 0,
    //   groupID: item.group_id,
    //   status: item.status,
    //   type: 'group',
    //   projectsid: item.projectsid,
    //   taskid: item.taskid,
    //   task_path: item.task_path,
    //   taskid_path: item.taskid_path,
    //   messages: item.messages,
    //   members: item.members,
    //   reference: item.uuid,
    //   targetMessageId: item.id,
    //   timestamp: 0,
    //   repo_id: '',
    //   filepath: '',
    // })

    if (item.category == '科技考核') {
      AddCheck(item)
    } else {
      seteditFlag(flag)
      seteditBatchFlag(!flag)
    }
    // }
    console.log('==========flag===lmf', flag)
  }

  const cancelBacklog = () => {
    console.log('调用cancel了嘛',)
    // this.props.form.resetFields();
    setaddFlag(false)
    seteditFlag(false);
    seteditingItem(null);
    seteditBatchFlag(false);
    seteditingItems([]);
  };

  // 新建文件
  const AddFile = () => {
    const tokenstr = localStorage.getItem('token') || '{}'
    let thislink = 'https://teams.osisbim.com/#/projectfileedit'
    thislink += '?category=' + category + '&hideheader=1&logintoken=' + tokenstr
    window.open(thislink, "_blank")
  };

  const AddCheck = (item) => {
    const tokenstr = localStorage.getItem('token') || '{}'
    let thislink = 'https://teams.osisbim.com/#/flow/flowdetail/' + item.uuid
    thislink += '?logintoken=' + tokenstr
    window.open(thislink, "_blank")
  };

  const debounceSearch = debounce((key) => {
    setkey(key)
    setpage(1)
    if (listTypeKey === 1) {
      getCardDataUse({ ...filterFetchObj, page: 1, key })
    } else {
      load({ key, ...filterFetchObj, page: 1 })
    }
    // setbacklogList([]);
  }, 1000)

  // const searchOnChange = (e) => {
  //   console.log('搜索的关键词', e.target.value)

  //   setkey(e.target.value)
  //   setpage(1)
  //   setbacklogList([]);
  //   // debounceSearch(e.target.value)
  //   // load({ key: e.target.value })
  // }

  const renderTreeNodes = (data) => {
    data = data ? data : []
    let children: any[] = []
    data.forEach((item, index) => {
      let obj: any = {
        title: item.name,
        key: item.name + item.group_id + index,
        children: [],
        ...item
      };
      if (item.children) obj.children = renderTreeNodes(item.children);
      children.push(obj);
    });
    return children
  }

  const fetchUserList = (params) => {
    memberList({ ...params, page: 1, num: 30 }).then((res) => {
      if (res.code === 0) {
        setMemberListArr(res.data)
      }
    })
  }

  const changeBlockTab = (type) => {
    setBlockType(type)
    localStorage.setItem('backlogType', JSON.stringify({ listType: listTypeKey, type , listSort: listSortKey}))
    if (listTypeKey === 1) {
      getCardDataUse({ ...filterFetchObj, type })
    } else {
      load({ ...filterFetchObj, page: 1, type })
    }
  }

  const searchDataDebounce = debounce((value) => {
    fetchUserList({ group_id, ...value })
  }, 1000)


  // @ts-ignore
  // @ts-ignore
  // @ts-ignore
  return (
    <div className={styles.projectInformationWraper} onClick={() => {seteditFlag(false)}}>
      <Helmet>
        <title>待办管理</title>
      </Helmet>
      {/* <Spin spinning={loading}> */}
        <Layout style={{ width: '100%', height: '100%', position: 'relative' }}>
          <div className={classnames({ [styles.leftContent]: !editFlag, [styles.leftContentActMin]: editFlag || judgeCard })}>
            <Sider width={220}>
              <div className={styles['leftMenuContent']}>
                {/* <Tree
                  showIcon
                  defaultExpandAll
                  defaultSelectedKeys={defaultTreeKey}//{defaultTreeKey}['全部00']
                  switcherIcon={<DownOutlined />}
                  treeData={leftTree}
                  onSelect={onTreeChange}
                /> */}
                <div className={styles.filterTitle}>
                  <span>筛选</span>
                  <span className={styles.filterClear} onClick={() => {
                    const filterArr = Object.keys(filterFetchObj)
                    if (filterArr.length) {
                      setFilterFetchObj({})
                    }
                  }}>清空条件</span>
                </div>
                <div className={styles.filterOption}>
                  <Input prefix={<Icon component={svg}/>}
                    onChange={(e) => {
                      console.log('搜索的关键词111', e.target.value)
                      debounceSearch(e.target.value)
                      // searchOnChange(e)
                    }}
                    // placeholder="搜索关键字"
                    // value = {key}
                    // style={{ width: 200, margin: '6px 0 6px 0' }}
                  />
                </div>
                <div className={styles.filterOption}>
                  <div className={styles.filterOptionTitle}>
                    <img src="https://public.osisbim.com/icon/apps/todo/todo_module.png" alt="" style={{width: 16}}/>
                    <span style={{marginLeft: 2}}>模块</span>
                  </div>
                  <Select
                    mode="multiple"
                    placeholder='选择模块'
                    onChange={(value) => {
                      filterFetchObj.tags = value
                      setFilterFetchObj({ ...filterFetchObj, boardid })
                    }}
                    style={{ width: '100%' }}
                    value={filterFetchObj.tags}
                    allowClear
                  >
                    {
                      tagsList && tagsList.map((item) => (
                        <Option value={item.tag} key={item.id}>{item.tag}</Option>
                      ))
                    }
                  </Select>
                </div>
                {
                  listTypeKey !== 1 && <div className={styles.filterOption}>
                    <div className={styles.filterOptionTitle}>
                      {/*<Rss theme="outline" size="16" fill="#6A6C6F"/>&nbsp;*/}
                      <img src="https://public.osisbim.com/icon/apps/todo/todo_status.png" alt="" style={{width: 16}}/>
                      <span style={{marginLeft: 2}}>状态</span>
                    </div>
                    <Checkbox.Group
                      onChange={(checkValues) => {
                        console.log(checkValues, 'checkValuescheckValues')
                        filterFetchObj.statusNames = checkValues
                        setFilterFetchObj({ ...filterFetchObj, boardid })
                      }}
                      value={filterFetchObj.statusNames}
                    >
                      <Row>
                        {statusMapList.map((item)=>{
                          return(
                            // tslint:disable-next-line:jsx-key
                            <Col span={12} className={styles.filterCheck}>
                              <Checkbox value={item.value}>{item.label}</Checkbox>
                            </Col>
                          )
                        })}
                      </Row>
                    </Checkbox.Group>
                  </div>
                }
                <div className={styles.filterOption}>
                  <div className={styles.filterOptionTitle}>
                    <img src="https://public.osisbim.com/icon/apps/todo/todo_priority.png" alt="" style={{width: 16}}/>
                    <span style={{marginLeft: 2}}>优先级</span>
                    {/*<Tooltip placement="right" overlayInnerStyle={{ color: '#000' }} color='#fff' title={<div>*/}
                    {/*  P1：非常紧急<br />*/}
                    {/*  P2：较紧急<br />*/}
                    {/*  P3：一般紧急<br />*/}
                    {/*  P4：较不紧急<br />*/}
                    {/*  /!* P5：不紧急<br />*/}
                    {/*  P6：建议、优化<br /> *!/*/}
                    {/*</div>}>*/}
                    {/*  <Help style={{ verticalAlign: 'middle', display: 'inline-block', height: '18px' }} theme="outline" size="16" fill="#C0C0C0"/>*/}
                    {/*</Tooltip>*/}
                  </div>
                  <Checkbox.Group
                    onChange={(checkValues) => {
                      console.log(checkValues, 'checkValuescheckValues')
                      filterFetchObj.priorityids = checkValues
                      setFilterFetchObj({ ...filterFetchObj, boardid })
                    }}
                    value={filterFetchObj.priorityids}
                  >
                    <Row>
                      <Col span={12}>
                        <Checkbox value={1}>P1</Checkbox>
                      </Col>
                      <Col span={12}>
                        <Checkbox value={2}>P2</Checkbox>
                      </Col>
                      <Col span={12}>
                        <Checkbox value={3}>P3</Checkbox>
                      </Col>
                      <Col span={12}>
                        <Checkbox value={4}>P4</Checkbox>
                      </Col>
                    </Row>
                  </Checkbox.Group>
                </div>
                <div className={styles.filterOption}>
                  <div className={styles.filterOptionTitle}>
                    <img src="https://public.osisbim.com/icon/apps/todo/todo_assignee.png" alt="" style={{width: 16}}/>
                    <span style={{marginLeft: 2}}>执行人</span>
                  </div>
                  <Select
                    mode="multiple"
                    placeholder="选择指派人"
                    optionFilterProp="children"
                    style={{ width: '100%' }}
                    onChange={(value) => {
                      console.log(value, 'valuevalue')
                      filterFetchObj.userids = value
                      setFilterFetchObj({ ...filterFetchObj, boardid })
                    }}
                    onSearch={(value) => {
                      searchDataDebounce({
                        key: value
                      })
                    }}
                    value={filterFetchObj.userids}
                    // filterOption={(input, option) =>
                    //   (option as any).children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                    // }
                  >
                    {
                      memberListArr && memberListArr.map((item) => (
                        <Option value={item.uid} key={item.id}>{item.real_name}</Option>
                      ))
                    }
                  </Select>
                </div>
                <div className={styles.filterOption}>
                  <div className={styles.filterOptionTitle}>
                    <img src="https://public.osisbim.com/icon/apps/todo/todo_owner.png" alt="" style={{width: 16}}/>
                    <span style={{marginLeft: 2}}>创建人</span>
                  </div>
                  <Select
                    mode="multiple"
                    placeholder="选择创建人"
                    optionFilterProp="children"
                    style={{ width: '100%' }}
                    onChange={(value) => {
                      console.log(value, 'valuevalue')
                      filterFetchObj.createuserids = value
                      setFilterFetchObj({ ...filterFetchObj, boardid })
                    }}
                    onSearch={(value) => {
                      searchDataDebounce({
                        key: value
                      })
                    }}
                    value={filterFetchObj.createuserids}
                    // filterOption={(input, option) =>
                    //   (option as any).children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                    // }
                  >
                    {
                      memberListArr && memberListArr.map((item) => (
                        <Option value={item.uid} key={item.id}>{item.real_name}</Option>
                      ))
                    }
                  </Select>
                </div>
                <div className={styles.filterOption}>
                  <div className={styles.filterOptionTitle}>
                    <img src="https://public.osisbim.com/icon/apps/todo/todo_worktime.png" alt="" style={{width: 16}}/>
                    <span style={{marginLeft: 2}}>是否逾期</span>
                  </div>
                  <Select
                    mode="multiple"
                    placeholder="选择逾期状态"
                    style={{ width: '100%' }}
                    onChange={(value) => {
                      filterFetchObj.time_status = value
                      setFilterFetchObj({ ...filterFetchObj, boardid })
                    }}
                    value={filterFetchObj.time_status}
                    allowClear
                  >
                    {
                      overdueOption.map((item) => (
                        <Option value={item}>{item}</Option>
                      ))
                    }
                  </Select>
                </div>
              </div>
            </Sider>
          </div>
          <Content id='content' style={{
            height: '100%',
            position: 'relative',
          }}>
            <div className={styles.containerFiltrate}>
              <div className={styles.filtrateTitle} style={{minWidth: 50}}>待办</div>
              <div className={styles.containerFiltrateTab}>
                <span className={classnames({ [styles.blockTabActive]: blockType === '微任务' })}
                      onClick={() => changeBlockTab('微任务')}>微任务</span>
                <span className={classnames({ [styles.blockTabActive]: blockType === '缺陷' })}
                      onClick={() => changeBlockTab('缺陷')} style={{marginLeft: 20}}>缺陷</span>
              </div>
              <div className={styles.containerFiltrateFilter}>
                {
                  listTypeKey === 1 ?
                    <div
                      onClick={() => {
                        setJudgeCard(!judgeCard)
                      }}
                      className={classnames({ [styles.filterZoom]: true, [styles.filterZoomActive]: !judgeCard })}
                    >
                      <Filter style={{ verticalAlign: 'middle' }} theme="outline" size="16" fill="#4388FF"/>
                      &nbsp;
                      筛选
                    </div>
                  : null
                }
                <Popover content={popoverContent} trigger="hover" placement="bottom">
                  <span style={{ margin: '0px 24px 0 15px',display: 'flex',minWidth: 80 }}>
                    <ViewGridList style={{ paddingTop: 3 }} theme="outline" size="16" fill="#4388FF"/>
                    &nbsp;
                    {listType[listTypeKey]}
                    &nbsp;
                    {/*<Down style={{ verticalAlign: 'middle' }} theme="outline" size="16"/>*/}
                  </span>
                </Popover>
                {
                  isDownSort?<SortAmountDown style={{ paddingTop: 3 }} onClick={()=>{setIsDownSort(false);debounceSearch('')}}
                                             theme="outline" size="16" fill="#4388FF"/>:
                    <SortAmountUp style={{ paddingTop: 3 }} onClick={()=>{setIsDownSort(true);debounceSearch('')}}
                                  theme="outline" size="16" fill="#4388FF"/>
                }
                <Popover content={popoverSortContent} trigger="hover" placement="bottom">
                  <span style={{ margin: '0px 124px 0 5px',display: 'flex',minWidth: 80 }}>
                    {listSort[listSortKey]}
                    {/*<Down style={{ verticalAlign: 'middle' }} theme="outline" size="16"/>*/}
                  </span>
                </Popover>
                <Button type="primary" icon={<EditOutlined />}
                        onClick={() => {setCreateBacklogOpen(true)}}>新建待办</Button>
              </div>
            </div>
            {
              listTypeKey === 2 && <GroupTablePage
                backlogList={backlogList}
                getCard={getCard}
                gradeOption={gradeOption}
              />
              ||
              listTypeKey === 1 && <GroupDragCardPage
                seteditingItem={seteditingItem}
                seteditFlag={seteditFlag}
                setShowDrawer={setShowDrawer}
                boardid={boardid}
                cardBlockList={cardBlockList}
                setCardBlockList={setCardBlockList}
                getCardDataUse={getCardDataUse}
                fetchStatusList={fetchStatusList}
              />
              ||
              listTypeKey === 0 && <div
                id="scrollableDiv"
                className={styles.scrollContainer}
                // onClick={(e) => {
                //   e.preventDefault()
                //   e.stopPropagation()
                // }}
              >
                <InfiniteScroll
                  dataLength={backlogList.length}
                  next={load}
                  hasMore={backlogList.length && (backlogList.length < total) ? true : false}
                  loader={<Skeleton paragraph={{ rows: 3 }} />}
                  endMessage={<Divider plain>没有更多了</Divider>}
                  scrollableTarget="scrollableDiv"
                >
                  <List
                    dataSource={backlogList}
                    itemLayout="vertical"
                    renderItem={item => (
                      <List.Item
                        className = {styles.toDoListItem}
                        key={item.id}
                        onClick={(e) => {
                          editBacklog(true, item)
                          getCard(item)
                          e.preventDefault()
                          e.stopPropagation()
                        }}
                        onMouseOver={() => {
                          setMouseOverId(item.id)
                        }}
                        extra={mouseOverId === item.id ?
                          <Popconfirm
                            placement='bottomRight'
                            title="确认删除?"
                            okText="确定"
                            cancelText="取消"
                            onConfirm={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              deleteCard({ uuid: item.uuid }).then((res) => {
                                if (res.code === 0) {
                                  message.info('删除成功')
                                  const backlogListArray = backlogList.filter((element) => element.id !== item.id)
                                  setbacklogList(backlogListArray)
                                  settotal(total - 1)
                                }
                              })
                            }}
                            onCancel={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                            }}
                          >
                            <Delete onClick={(e) => {
                              e.preventDefault()
                              e.stopPropagation()
                              return false
                            }} theme="outline" size="16" fill="#6A6C6F" />
                          </Popconfirm>
                        : null}
                      >
                        <List.Item.Meta
                          avatar={
                          <div style={{ height: 30, }}>
                            <Fire style={{ verticalAlign: 'text-bottom', paddingTop: 5, display: 'block' }}
                                  size="16" fill={gradeOption.find(itemChild => itemChild.value === item.priority)?.color}/>
                          </div>}
                          title={<div className={styles.taskWarpper}>
                            <span className={styles.taskCode}>#{item.id}</span>
                            <a className={styles.taskName}>{item.title}</a>
                            {
                              item.endedAt && <span className={styles.list_endDate}>
                              <span style={{ color: moment(item.endedAt).valueOf() < now ? '#FF7D2D' : null }}>
                                {
                                  moment(item.endedAt).format('YYYY/MM/DD')
                                }
                                截止
                              </span>
                            </span>
                            }
                          </div>}
                        />
                        <div className={styles.taskContentMoudle}>
                          {/* <span className={styles.taskTypeMoudle}>
                            未指派
                          </span> */}
                          <div className={styles.tagsMoudle} style={item.tags? null : {display: 'none'}}>
                            {
                              item.tags && item.tags.map((tagSingle, key) => {
                                if (key < 3) {
                                  return <Tooltip placement="bottom" overlayInnerStyle={{ color: '#000' }} color='#fff' title={tagSingle.tag}>
                                    <span className={styles.taskTag} style={{ backgroundColor: tagSingle.color || '#1890ff' }}>
                                      {tagSingle.tag}
                                    </span>
                                  </Tooltip>
                                }
                              })
                            }
                            {
                              item.tags && item.tags.length > 3 && <Popover
                                content={<div>
                                  {
                                    item.tags && item.tags.map((tagSingle, key) => {
                                      if (key === item.tags.length - 1) {
                                        return <span key={tagSingle.id}>
                                          {tagSingle.tag}
                                        </span>
                                      } else {
                                        return <span key={tagSingle.id}>
                                          {tagSingle.tag + ', '}
                                        </span>
                                      }
                                    })
                                  }
                                </div>}
                                placement="bottom"
                                trigger="hover"
                              >
                                <span className={styles.taskTagExtend}>
                                  等{item.tags.length}个模块
                                  <Down color='#1890ff' style={{ verticalAlign: 'middle', lineHeight: '16px' }} theme="outline" size="16"/>
                                </span>
                              </Popover>
                            }
                          </div>
                          <span className={styles.taskStatusMoudle}>
                            <CopyrightOutlined />
                            <span>{item.statusName}</span>
                          </span>
                          <span className={styles.taskStatusMoudle}>
                            <People style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#b2b2b2"/>
                            <span>
                              {
                                item.owner_user_name
                              }
                            </span>
                          </span>
                          <span className={styles.taskStatusMoudle}>
                            <HandRight style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#b2b2b2"/>
                            <span>
                              {
                                item.accept_users_info ? item.accept_users_info.map((itemChild) => itemChild.name + ' ') : '未指派'
                              }
                            </span>
                          </span>
                          <span className={styles.taskStatusMoudle}>
                            <AlarmClock style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#b2b2b2"/>
                            <span>
                              {
                                item.effort
                              }天
                            </span>
                          </span>
                          {/*{*/}
                          {/*  item.endedAt && <span className={styles.taskStatusMoudle}>*/}
                          {/*    <AlarmClock style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#b2b2b2"/>*/}
                          {/*    <span style={{ color: moment(item.endedAt).valueOf() < now ? '#E54D42' : null }}>*/}
                          {/*      {*/}
                          {/*        moment(item.endedAt).format('YYYY-MM-DD')*/}
                          {/*      }*/}
                          {/*      截止*/}
                          {/*    </span>*/}
                          {/*  </span>*/}
                          {/*}*/}
                          {/* <span className={styles.taskStatusMoudle}>
                            <UserSwitchOutlined />完成人员:
                            <span>{item.acomplish_usersName ? item.acomplish_usersName : '暂未完成'}</span>
                          </span> */}
                          {/* <span className={styles.taskStatusMoudle} onClick={() => {
                            replyTaskMessage(item)
                          }}>
                            <MessageOutlined />
                          </span> */}
                        </div>
                      </List.Item>
                    )}
                  />
                </InfiniteScroll>
              </div>
            }
          </Content>
          {/* <PublicReplyComponent showReply={showReply} setShowReply={setShowReply} threadConversation={threadConversation as Conversation} /> */}
          {/* <ReplyModal replyModalVisble={showReply} setReplyModalVisble={setShowReply} propsMessage={
            {
              conversation: threadConversation as Conversation,
              loginUser: loginUser,
              messageData: [],
              dataBase: {
                peerDB: imDB,
                groupMessageDB,
                im,
                groupDB,
                contactDB,
                conversationDB,
              }
            }
          } /> */}
        </Layout>
      {/* </Spin> */}
      <div
        id='drawer'
        className={classnames({ [styles.backlogModalWrapMax]: editFlag })}
        onClick={(e) => {
          e.stopPropagation()
        }}
      >
       <div className={styles.backlogModalInnerWrap}>
          {/* {
            editFlag && <div className={styles.buttonInner} onClick={cancelBacklog}>
              <Right theme="filled" size="16" fill="#333"/>
            </div>
          } */}
          {
            editingItem && editFlag &&
            <div  className={`${styles.backlogDetailBody} targetElementForDrawerEditor`}>
              <BacklogComponent regionid={regionid} blockType={blockType} projectTaskid={project_taskid}
                statusMapList={statusMapList} defaultBoardid={editingItem?.boardid} queryData={queryData}
                editingItem={editingItem} showContent={editFlag}
                filterFetchObj={filterFetchObj}
                refreshHook={refreshHook}
                backlogList={backlogList}
                closeFunc={cancelBacklog}
                refreshTag={(boardidPram?: any) => {
                  return fetchStatusList(boardidPram)
                }}
                onDeleteCard={(item) => {
                  deleteCard({ uuid: item.uuid }).then((res) => {
                    if (res.code === 0) {
                      message.info('删除成功')
                      const backlogListArray = backlogList.filter((element) => element.id !== item.id)
                      setbacklogList(backlogListArray)
                      settotal(total - 1)
                      cancelBacklog()
                    }
                  })
                }}
              />

              <Comment
                editingItem={editingItem}
                commentFreshFlag={commentFreshFlag}
              />

            </div>
          }
        </div>
      </div>

      <Modal
        width={'759px'}
        bodyStyle={{height: '520px', overflowY: 'auto', padding: '0px', borderRadius: '40px'}}
        destroyOnClose={true}
        open={createBacklogOpen}
        maskClosable={false}
        closable={false}
        footer={null}
        onCancel={() => setCreateBacklogOpen(false)}
        >
        <BacklogComponent
          closeFunc={() => setCreateBacklogOpen(false)}
          regionid={regionid}
          groupId={group_id}
          blockType={blockType}
          queryData={queryData}
          projectTaskid={project_taskid}
          refreshHook={refreshHook}
          closeDrawer={setCreateBacklogOpen}
          statusMapList={statusMapList}
          defaultBoardid={boardid}
          showContent={createBacklogOpen}
          refreshTag={(boardidPram?: number) => {
            return fetchStatusList(boardidPram)
          }}
        />
      </Modal>
    </div>
  );
}
export default ProjectInformation;
