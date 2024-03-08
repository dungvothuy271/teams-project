import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Layout, Button,
} from 'antd';
import { parse } from 'qs';
// import InfiniteScroll from 'react-infinite-scroll-component';
import styles from './ProjectInformation.less';
import { EditOutlined } from '@ant-design/icons';
import classnames from 'classnames'
import { glideDataGridGh } from 'teams-react-datasheet-canvas/dist/src/App';
import { allColumns, allCardData, getUser, getAllUser, getAllProject } from '../../services/project/block'
// import { debounce, throttle } from 'lodash'
import { useLocation } from 'react-router-dom'
// import BacklogComponent from './backlogComponent'
// import Comment from './comments'
// import GroupDragCardPage from './groupDragCardPage'
import GroupTablePage from './groupTablePage'
import day from 'dayjs';
import { Helmet } from "react-helmet";
import TableDetail from './tableDetail'
import TabsLine from './tabs/Tabbar';
const { Content } = Layout;

const { GridCellKind } = glideDataGridGh;

type AllField = {[key:string]: any}

interface Props {
}

const token = JSON.parse(localStorage.getItem('token') as string)
const now = (new Date()).valueOf()

const ProjectInformation: React.FC<Props> = (props) => {

  const location = useLocation()
  console.log(location, "locationlocation")
  const query: any = parse(location.search, {ignoreQueryPrefix: true}) || {}
  const tableRef = useRef();

  // try {
  //   backLogType = JSON.parse(localStorage.getItem('backlogType') || '{}')
  // } catch (e) {
  //   console.log(e)
  // }

  const [boardid, setboardid] = useState<number>(query?.boardid ? Number(query?.boardid) : 0);
  const [editFlag, seteditFlag] = useState<boolean>(false);
  const [editingItem, seteditingItem] = useState<any>(null);
  const [borderUsers, setBorderUsers] = useState([])
  const [borderProject, setBorderProject] = useState([])
  const [isUserLoad, setIsUserLoad] = useState<boolean>(false);
  const [tableData, setTableData] = useState([])
  const [columnsTable, setColumnsTable] = useState([])

  const [commentFreshFlag ,setCommentFreshFlag] = useState<number>(0)

  const arrayToOption = (arr: { [key: string]: any }[], currentData: string) => {
    if (!Array.isArray(arr)) {
      return { resultArr: [], resultText: '' }
    }
    const currentDataArr = currentData.split(',');
    const resultArray = [];
    arr.forEach((item) => {
      if (currentDataArr.includes(String(item.value))) {
        resultArray.push(item.label);
      }
    })

    const resultText = resultArray.join(',');

    return { resultText }
  }

  const handleTransfer = (currentClumns, item) => {
    const handleId = item.id ? "#" + item.id : ''
    const singleDataObj = {}
    currentClumns.map((columnsObj) => {
      singleDataObj[columnsObj.id] = {
        kind: columnsObj.type && columnsObj.type === 'Custom' ? GridCellKind.Custom : GridCellKind[columnsObj.type],
        allowOverlay: columnsObj.id === 'id' ? false : true,
        copyData: columnsObj.id === 'id' ? handleId : item[columnsObj.id],
        readonly: columnsObj.id === 'id' ? true : false,
        singleCellText: columnsObj.label
      }

      if (columnsObj.type === 'Custom' && columnsObj.custom === 'button-cell') {
        singleDataObj[columnsObj.id].data = {
          kind: columnsObj.custom,
          backgroundColor: ["transparent", "transparent"],
          color: columnsObj.id === 'id' ? ["#000000", "#000000"] : ["#000000", "#007aeb"],
          borderColor: "transparent",
          borderRadius: 9,
          title: columnsObj.id === 'id' ? handleId : '查看描述',
          onClick: (e) => {
            // e.stopPropagation();
            getCard(singleDataObj)
          },
        }

        if (columnsObj.id === 'id') {
          singleDataObj[columnsObj.id].data.iconColor = ["#000000", "#007AEB"]
          singleDataObj[columnsObj.id].data.iconTitle = "详情"
        }
      }

      if (columnsObj.type === 'Text') {
        singleDataObj[columnsObj.id].data = item[columnsObj.id]
        singleDataObj[columnsObj.id].displayData = item[columnsObj.id]
      }

      if (columnsObj.type === 'Custom' && (columnsObj.custom === 'antd-single-select' || columnsObj.custom === 'antd-multi-select')) {
        const juageUser = columnsObj.id === 'userid' || columnsObj.id === 'accept_users';
        let resultAllowedValues = []
        if (juageUser) {
          resultAllowedValues = borderUsers
        } else if (columnsObj.id === 'boardid') {
          resultAllowedValues = borderProject
        } else {
          resultAllowedValues = columnsObj?.items?.values
        }
        const arrOptionResult = arrayToOption(resultAllowedValues, String(item[columnsObj.id]))
        singleDataObj[columnsObj.id].displayData = item[columnsObj.id]|| ''
        singleDataObj[columnsObj.id].data = {
          kind: columnsObj.custom,
          allowedValues: columnsObj?.items?.values || [],
          data: item[columnsObj.id] ? String(item[columnsObj.id]) : '',
          displayData: arrOptionResult.resultText || ''
        }

        if (columnsObj.id === 'boardid') {
          singleDataObj[columnsObj.id].data.allowedValues = borderProject;
        }

        if (columnsObj.id === 'userid' || columnsObj.id === 'accept_users') {
          singleDataObj[columnsObj.id].data.allowedValues = (value: string) => {
            if (value) {
              return getUser({
                page: 1,
                num: 30,
                key: value,
              }).then((res) => {
                if (res.code === 0) {
                  const resData = res.data.res;
                  const projectData = resData.map((resDataItem) => ({ label: resDataItem.real_name, value: resDataItem.user_id }));
                  return projectData;
                } else {
                  return borderUsers || []
                }
              })
            } else {
              return borderUsers;
            }
          }
        }
      }

      if (columnsObj.type === 'Custom' && columnsObj.custom === 'date-picker-cell') {
        singleDataObj[columnsObj.id].data = {
          kind: columnsObj.custom,
          displayDate: item[columnsObj.id] ? day(new Date(item[columnsObj.id])).format('YYYY/MM/DD') : day(new Date()).format('YYYY/MM/DD'),
          copyData: item[columnsObj.id] ? day(new Date(item[columnsObj.id])).format('YYYY/MM/DD') : day(new Date()).format('YYYY/MM/DD'),
          date: item[columnsObj.id],
          format: 'date'
        }
      }
    })

    singleDataObj['uuid'] = item.uuid

    return singleDataObj
  }

  const getTableData = (params?: { [key: string]: any }) => {
    allColumns({ board_card_table: 'board_card', board_id: boardid }).then((res) => {
      if (res.code === 0 && res.data) {
        const currentClumns = [];
        res.data.map((item) => {
          if (!item.hidden && item.name !== 'uuid') {
            currentClumns.push({
              ...item,
              title: item.label,
              id: item.name,
              width: 150
            })
          }
        })
        setColumnsTable(currentClumns)

        allCardData({
          table_name: 'board_card',
          num: 100000,
          page: 1,
          boardid,
          order_by: [
            {
                column: "createdAt",
                order: "desc"
            }
          ]
          // and_filters: [
          //   {
          //       filter_key: 'boardid',
          //       filter_value: String(boardid),
          //       filter_type: 5,
          //       is_array: true,
          //       is_null: true,
          //       is_single: false
          //   }
          // ],
        }).then((res) => {
          console.log(res, '2')
          if (res.code === 0 && res.data) {
            const backlogList = res.data.Data
            const tableDataCurrent = backlogList.map((item) => {
              const singleDataObj = handleTransfer(currentClumns, item)
              // return {
              //     numberCode: {
              //         kind: GridCellKind.Custom,
              //         allowOverlay: false,
              //         copyData: "#" + item.id,
              //         readonly: true,
              //         data: {
              //             kind: "button-cell",
              //             backgroundColor: ["transparent", "transparent"],
              //             color: ["#000000", "#000000"],
              //             borderColor: "transparent",
              //             borderRadius: 9,
              //             title: "#" + item.id,
              //             iconColor: ["#000000", "#007AEB"],
              //             iconTitle: "详情",
              //             onClick: (e) => {
              //               // e.stopPropagation();
              //               getCard(item)
              //             },
              //         },
              //     },
              //     titleText: {
              //       kind: GridCellKind.Text,
              //       allowOverlay: true,
              //       readonly: false,
              //       // allowWrapping: true,
              //       data: item.title,
              //       displayData: item.title,
              //       copyData: item.title,
              //     },
              //     describe: {
              //       kind: GridCellKind.Custom,
              //         allowOverlay: false,
              //         copyData: '查看描述',
              //         readonly: true,
              //         data: {
              //             kind: "button-cell",
              //             backgroundColor: ["transparent", "transparent"],
              //             color: ["#000000", "#007aeb"],
              //             borderColor: "transparent",
              //             borderRadius: 9,
              //             title: '查看描述',
              //             onClick: () => getCard(item),
              //         },
              //     },
              //     selectType: {
              //       // kind: GridCellKind.Custom,
              //       // // readonly: false,
              //       // allowOverlay: true,
              //       // // displayData: "单选1111111111",
              //       // // copyData: "单选1111111111",
              //       // data: {
              //       //   kind: "antd-single-select",
              //       //   allowedValues: ["单选1111111111", "单选2", "单选3", "单选4", "单选5"],
              //       //   value: "单选1111111111",
              //       // },
              //       kind: GridCellKind.Custom,
              //       readonly: false,
              //       allowOverlay: true,
              //       displayData: item.type || '',
              //       copyData: item.type || '',
              //       data: {
              //         kind: "antd-single-select",
              //         allowedValues: ['微任务', '缺陷'],
              //         data: item.type || '',
              //         displayData: item.type || ''
              //       }
              //     },
              //     projectOwner: {
              //       kind: GridCellKind.Custom,
              //       // readonly: false,
              //       allowOverlay: true,
              //       displayData: String(item.boardid),
              //       copyData: String(item.boardid),
              //       data: {
              //         kind: "antd-single-select",
              //         allowedValues: (value: string) => {
              //           return groupRegionListProject({
              //             page: 1,
              //             num: 20,
              //             regionid: item.boardid,
              //           }).then((res) => {
              //             console.log(res, 'resresresresres')
              //             if (res.code === 0) {
              //               const resData = res.data.res;
              //               const projectData = resData.map((resDataItem) => ({ label: resDataItem.name, value: resDataItem.boardid }));
              //               return projectData;
              //             } else {
              //               return []
              //             }
              //           })
              //         },
              //         data: String(item.boardid),
              //         displayData: String(item.boardid),
              //       },
              //     },
              //     endTime: {
              //       kind: GridCellKind.Custom,
              //       allowOverlay: true,
              //       copyData: item.endedAt ? new Date(item.endedAt).toISOString() : null,
              //       data: {
              //           kind: "date-picker-cell",
              //           date: item.endedAt ? new Date(item.endedAt) : null,
              //           displayDate: item.endedAt ? new Date(item.endedAt).toISOString() : null,
              //           format: "date",
              //       },
              //     },
              //     module: {
              //       kind: GridCellKind.Custom,
              //       readonly: false,
              //       allowOverlay: true,
              //       // displayData: "多选111111111",
              //       // copyData: item.tags ? arrayToString(item.tags, 'id') : '',
              //       copyData: item.category,
              //       data: {
              //         kind: "antd-multi-select",
              //         allowedValues: (value: string) => {
              //           return getTag({
              //             id: item.boardid,
              //           }).then((res) => {
              //             console.log(res, 'resresresresres')
              //             if (res.code === 0) {
              //               const resData = res.data;
              //               const projectData = resData.map((resDataItem) => ({ label: resDataItem.tag, value: resDataItem.id }));
              //               return projectData;
              //             } else {
              //               return []
              //             }
              //           })
              //         },
              //         // data: item.tags ? arrayToString(item.tags, 'id') : '',
              //         // displayData: item.tags ? arrayToString(item.tags, 'tag'): ''
              //         data: item.category,
              //         displayData: item.category,
              //       },
              //     },
              //     status: {
              //       kind: GridCellKind.Custom,
              //       // readonly: false,
              //       allowOverlay: true,
              //       // displayData: "单选1111111111",
              //       copyData: item.statusName,
              //       data: {
              //         kind: "antd-single-select",
              //         allowedValues: [],
              //         data: item.statusName,
              //         displayData: item.statusName,
              //       },
              //     },
              //     priority: {
              //       kind: GridCellKind.Custom,
              //       // readonly: false,
              //       allowOverlay: true,
              //       // displayData: "单选1111111111",
              //       copyData: String(item.priority),
              //       data: {
              //         kind: "antd-single-select",
              //         allowedValues: arrOptionResult.resultArr,
              //         data: String(item.priority),
              //         displayData: arrOptionResult.resultText,
              //       },
              //     },
              //     creater: {
              //       kind: GridCellKind.Custom,
              //       // readonly: false,
              //       allowOverlay: true,
              //       // displayData: "单选1111111111",
              //       copyData: String(item.userid),
              //       data: {
              //         kind: "antd-single-select",
              //         allowedValues: (value: string) => {
              //           if (value) {
              //             return getUser({
              //               page: 1,
              //               num: 30,
              //               key: value,
              //             }).then((res) => {
              //               console.log(res, 'resresresresres')
              //               if (res.code === 0) {
              //                 const resData = res.data.res;
              //                 const projectData = resData.map((resDataItem) => ({ label: resDataItem.real_name, value: resDataItem.user_id }));
              //                 return projectData;
              //               } else {
              //                 return []
              //               }
              //             })
              //           } else {
              //             return new Promise((resove) => {
              //               resove([])
              //             })
              //           }
              //         },
              //         data: String(item.userid),
              //         displayData: item.owner_user_name || '',
              //       },
              //     },
              //     operator: {
              //         kind: GridCellKind.Custom,
              //         readonly: false,
              //         allowOverlay: true,
              //         // displayData: "多选111111111",
              //         // copyData: item.accept_users_info ? arrayToString(item.accept_users_info, 'userid') : '',
              //         copyData: item.accept_users,
              //         data: {
              //           kind: "antd-multi-select",
              //           allowedValues: (value: string) => {
              //             if (value) {
              //               return getUser({
              //                 page: 1,
              //                 num: 30,
              //                 key: value,
              //               }).then((res) => {
              //                 console.log(res, 'resresresresres')
              //                 if (res.code === 0) {
              //                   const resData = res.data.res;
              //                   const projectData = resData.map((resDataItem) => ({ label: resDataItem.real_name, value: resDataItem.user_id }));
              //                   return projectData;
              //                 } else {
              //                   return []
              //                 }
              //               })
              //             } else {
              //               return []
              //             }
              //           },
              //           // data: item.accept_users_info ? arrayToString(item.accept_users_info, 'userid') : '',
              //           // displayData: item.accept_users_info ? arrayToString(item.accept_users_info, 'name') : '',
              //           data: item.accept_users,
              //           displayData: item.accept_users,
              //         },
              //     },
              //     // number: {
              //     //     kind: GridCellKind.Custom,
              //     //     allowOverlay: true,
              //     //     copyData: "4",
              //     //     data: {
              //     //         kind: "number-input-cell",
              //     //         data: 123,
              //     //         displayData: '123',
              //     //     },
              //     // },
              //     updateTime: {
              //       kind: GridCellKind.Custom,
              //       allowOverlay: true,
              //       copyData: new Date(item.updatedAt).toISOString(),
              //       data: {
              //           kind: "date-picker-cell",
              //           date: new Date(item.updatedAt),
              //           displayDate: new Date(item.updatedAt).toISOString(),
              //           format: "date",
              //       },
              //     },
              //     creationTime: {
              //       kind: GridCellKind.Custom,
              //       allowOverlay: true,
              //       copyData: new Date(item.createdAt).toISOString(),
              //       data: {
              //           kind: "date-picker-cell",
              //           date: new Date(item.createdAt),
              //           displayDate: new Date(item.createdAt).toISOString(),
              //           format: "date",
              //       },
              //     },
              // }
              return singleDataObj
            })

            setTableData(tableDataCurrent)
          }
        })
      }
    })
  }

  useEffect(() => {
    // getTableData();
    const allUserData = getAllUser({
      board_card_table: "board_card",
      columns: [],
      // and_filters: [
      //     {
      //         "filter_key": "boardid",
      //         "filter_value": "0",
      //         "filter_type": 5,
      //         "is_array": true,
      //         "is_null": true,
      //         "is_single": false
      //     }
      // ]
    })
    const allProject = getAllProject({
      board_card_table: "board_card",
      columns: [],
    })
    Promise.all([allUserData, allProject])
    .then((res) => {
      console.log(res, 'resresresresresres')
      const allUserDataRes = res[0];
      const allProjectRes = res[1];
      if (allUserDataRes.code === 0) {
        const projectData = allUserDataRes.data.map((resDataItem) => ({ label: resDataItem.nick, value: resDataItem.id }));
        setBorderUsers(projectData);
      }
      if (allProjectRes.code === 0) {
        const projectDataBoard = allProjectRes.data.map((resDataItem) => ({ label: resDataItem.title, value: resDataItem.id }));
        setBorderProject(projectDataBoard);
      }
      setIsUserLoad(true);
    }).catch(() => {
      setBorderUsers([])
      setIsUserLoad(true);
    })
  }, [])

  useEffect(() => {
    if (isUserLoad) {
      getTableData();
      setIsUserLoad(false);
    }
  }, [isUserLoad])

  const getCard = (item?: { [key: string]: any }) =>{
    // const card_id = item?item.id:cardid;
    // if (card_id) {
    //   getCardEdit({ id: card_id }).then((res) => {
    //     console.log('卡片详情返回===',res)
    //     if (res.code === 0) {
    //       if (res.data.type != blockType) {
    //         setBlockType(res.data.type)
    //         localStorage.setItem('backlogType', JSON.stringify({ listType: listTypeKey, type: res.data.type, listSort: listSortKey }))
    //         if (listTypeKey === 1) {
    //           // getCardDataUse({ ...filterObj, type: res.data.type })
    //           getTableData()
    //         } else {
    //           load({ ...filterObj, page: 1, type: res.data.type })
    //         }
    // FIXME 这里setTimeout之后需要去掉
            setTimeout(() => {
              seteditFlag(true)
              seteditingItem(item)
            })
    //       } else {
    //         seteditFlag(true)
    //         seteditingItem(res.data)
    //       }
    //     }
    //   })
    // }
  }

  const refreshHook = (savePage?: boolean) => {
    setCommentFreshFlag(commentFreshFlag+1)
    // if (listTypeKey === 1) {
      // getCardDataUse()
      getTableData()
    // } else {
    //   load({ ...filterFetchObj, page: 1 })
    // }
  }

  // const load = (parmState?: Record<string | number | symbol, any>) => {
  //   if (loading) {
  //     return
  //   }
  //   setLoading(true)
  //   console.log('传入load里的', parmState,'filterFetchObj===',filterFetchObj, 'rightStatus===', rightStatus, page)
  //   // const reqRightItem = dealRightItem(rightStatus, rightMent)
  //   let params = {
  //     project_taskid: project_taskid,
  //     num: numDefault,
  //     page,
  //     key,
  //     type: blockType,
  //     sort_by: listSortKey === 0?'priority':listSortKey === 1?'endedAt':'createdAt',
  //     sort: isDownSort?'desc':'asc',
  //     ...filterFetchObj,
  //     boardid
  //     // ...reqRightItem
  //   };

  //   params = parmState ? { ...params, ...parmState } : params
  //   console.log('右侧load上传的参数', params)

  //   getallList(params).then(async (res) => {
  //     if (res.data.res) {
  //       // addParam(res.data.res)
  //       setpage(params.page + 1)
  //       if (params.page === 1) {
  //         setbacklogList(res.data.res);
  //       } else {
  //         setbacklogList(backlogList.concat(res.data.res));
  //       }
  //       settotal(res.data.index.total);
  //       setLoading(false)
  //     } else {
  //       setpage(1)
  //       setbacklogList([]);
  //       settotal(res.data.index.total);
  //       setLoading(false)
  //     }
  //   }).catch((err) => {
  //     console.log(err)
  //     setpage(1)
  //     setLoading(false)
  //   });
  // };

  const cancelBacklog = () => {
    console.log('调用cancel了嘛',)
    // this.props.form.resetFields();
    // setaddFlag(false)
    seteditFlag(false);
    seteditingItem(null);
    // seteditBatchFlag(false);
    // seteditingItems([]);
  };

  // @ts-ignore
  return (
    <div
      className={styles.projectInformationWraper}
      onClick={() => {
        seteditFlag(false)
        if (tableRef.current) {
          (tableRef.current as any).concealMenu();
        }
      }}
    >
      <Helmet>
        <title>待办管理</title>
      </Helmet>
      {/* <Spin spinning={loading}> */}
        <Layout style={{ width: '100%', height: '100%', position: 'relative' }}>
          <Content id='content' style={{
            height: '100%',
            position: 'relative',
          }}>
            <div className={styles.containerFiltrate}>
              <div className={styles.containerFiltrateFilter}>
                <div style={{ height: 32, width: 500 }}>
                  <TabsLine
                    pluginTabs={[
                      { title: "tab1", key: "1", closable: false, content: {} },
                      { title: "tab2", key: "2", closable: false, content: {} },
                    ]}
                    addNewpage={() => {}}
                    openPlugin={(tab) => {
                      console.log(tab, 'tabtabtab')
                    }}
                  />
                </div>
                <Button type="primary" icon={<EditOutlined />}
                  onClick={() => {
                    console.log(new Date().toISOString())
                    const currentLine = handleTransfer(columnsTable, {
                      accept_users: "",
                      boardid: '',
                      category: "",
                      createdAt: new Date().toISOString(),
                      description: '',
                      endedAt: "",
                      id: '',
                      priority: 4,
                      startedAt: "",
                      statusName: "新建",
                      title: "",
                      type: "微任务",
                      updatedAt: new Date().toISOString(),
                      userid: token.uid,
                    })

                    tableData.unshift(currentLine)
                    console.log(tableData, 'columnsTablecolumnsTable')
                    setTableData(tableData.concat([]))
                  }}
                >
                  新建待办
                </Button>
              </div>
            </div>
            {
              <GroupTablePage
                ref={tableRef}
                tableData={tableData}
                columnsTable={columnsTable}
                boardid={boardid}
                setTableData={setTableData}
              />
              // ||
              // listTypeKey === 1 && <GroupDragCardPage
              //   seteditingItem={seteditingItem}
              //   seteditFlag={seteditFlag}
              //   setShowDrawer={setShowDrawer}
              //   boardid={boardid}
              //   cardBlockList={cardBlockList}
              //   setCardBlockList={setCardBlockList}
              //   getCardDataUse={getCardDataUse}
              //   fetchStatusList={fetchStatusList}
              // />
              // ||
              // XXX 列表视图dom，需要把数据填充上
              // listTypeKey === 0 && <div
              //   id="scrollableDiv"
              //   className={styles.scrollContainer}
              //   // onClick={(e) => {
              //   //   e.preventDefault()
              //   //   e.stopPropagation()
              //   // }}
              // >
              //   <InfiniteScroll
              //     dataLength={backlogList.length}
              //     next={load}
              //     hasMore={backlogList.length && (backlogList.length < total) ? true : false}
              //     loader={<Skeleton paragraph={{ rows: 3 }} />}
              //     endMessage={<Divider plain>没有更多了</Divider>}
              //     scrollableTarget="scrollableDiv"
              //   >
              //     <List
              //       dataSource={backlogList}
              //       itemLayout="vertical"
              //       renderItem={item => (
              //         <List.Item
              //           className = {styles.toDoListItem}
              //           key={item.id}
              //           onClick={(e) => {
              //             editBacklog(true, item)
              //             getCard(item)
              //             e.preventDefault()
              //             e.stopPropagation()
              //           }}
              //           onMouseOver={() => {
              //             setMouseOverId(item.id)
              //           }}
              //           extra={mouseOverId === item.id ?
              //             <Popconfirm
              //               placement='bottomRight'
              //               title="确认删除?"
              //               okText="确定"
              //               cancelText="取消"
              //               onConfirm={(e) => {
              //                 e.preventDefault()
              //                 e.stopPropagation()
              //                 deleteCard({ uuid: item.uuid }).then((res) => {
              //                   if (res.code === 0) {
              //                     message.info('删除成功')
              //                     const backlogListArray = backlogList.filter((element) => element.id !== item.id)
              //                     setbacklogList(backlogListArray)
              //                     settotal(total - 1)
              //                   }
              //                 })
              //               }}
              //               onCancel={(e) => {
              //                 e.preventDefault()
              //                 e.stopPropagation()
              //               }}
              //             >
              //               <Delete onClick={(e) => {
              //                 e.preventDefault()
              //                 e.stopPropagation()
              //                 return false
              //               }} theme="outline" size="16" fill="#6A6C6F" />
              //             </Popconfirm>
              //           : null}
              //         >
              //           <List.Item.Meta
              //             avatar={
              //             <div style={{ height: 30, }}>
              //               <Fire style={{ verticalAlign: 'text-bottom', paddingTop: 5, display: 'block' }}
              //                     size="16" fill={gradeOption.find(itemChild => itemChild.value === item.priority)?.color}/>
              //             </div>}
              //             title={<div className={styles.taskWarpper}>
              //               <span className={styles.taskCode}>#{item.id}</span>
              //               <a className={styles.taskName}>{item.title}</a>
              //               {
              //                 item.endedAt && <span className={styles.list_endDate}>
              //                 <span style={{ color: moment(item.endedAt).valueOf() < now ? '#FF7D2D' : null }}>
              //                   {
              //                     moment(item.endedAt).format('YYYY/MM/DD')
              //                   }
              //                   截止
              //                 </span>
              //               </span>
              //               }
              //             </div>}
              //           />
              //           <div className={styles.taskContentMoudle}>
              //             {/* <span className={styles.taskTypeMoudle}>
              //               未指派
              //             </span> */}
              //             <div className={styles.tagsMoudle} style={item.tags? null : {display: 'none'}}>
              //               {
              //                 item.tags && item.tags.map((tagSingle, key) => {
              //                   if (key < 3) {
              //                     return <Tooltip placement="bottom" overlayInnerStyle={{ color: '#000' }} color='#fff' title={tagSingle.tag}>
              //                       <span className={styles.taskTag} style={{ backgroundColor: tagSingle.color || '#1890ff' }}>
              //                         {tagSingle.tag}
              //                       </span>
              //                     </Tooltip>
              //                   }
              //                 })
              //               }
              //               {
              //                 item.tags && item.tags.length > 3 && <Popover
              //                   content={<div>
              //                     {
              //                       item.tags && item.tags.map((tagSingle, key) => {
              //                         if (key === item.tags.length - 1) {
              //                           return <span key={tagSingle.id}>
              //                             {tagSingle.tag}
              //                           </span>
              //                         } else {
              //                           return <span key={tagSingle.id}>
              //                             {tagSingle.tag + ', '}
              //                           </span>
              //                         }
              //                       })
              //                     }
              //                   </div>}
              //                   placement="bottom"
              //                   trigger="hover"
              //                 >
              //                   <span className={styles.taskTagExtend}>
              //                     等{item.tags.length}个模块
              //                     <Down color='#1890ff' style={{ verticalAlign: 'middle', lineHeight: '16px' }} theme="outline" size="16"/>
              //                   </span>
              //                 </Popover>
              //               }
              //             </div>
              //             <span className={styles.taskStatusMoudle}>
              //               <CopyrightOutlined />
              //               <span>{item.statusName}</span>
              //             </span>
              //             <span className={styles.taskStatusMoudle}>
              //               <People style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#b2b2b2"/>
              //               <span>
              //                 {
              //                   item.owner_user_name
              //                 }
              //               </span>
              //             </span>
              //             <span className={styles.taskStatusMoudle}>
              //               <HandRight style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#b2b2b2"/>
              //               <span>
              //                 {
              //                   item.accept_users_info ? item.accept_users_info.map((itemChild) => itemChild.name + ' ') : '未指派'
              //                 }
              //               </span>
              //             </span>
              //             <span className={styles.taskStatusMoudle}>
              //               <AlarmClock style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#b2b2b2"/>
              //               <span>
              //                 {
              //                   item.effort
              //                 }天
              //               </span>
              //             </span>
              //             {/*{*/}
              //             {/*  item.endedAt && <span className={styles.taskStatusMoudle}>*/}
              //             {/*    <AlarmClock style={{ verticalAlign: 'middle' }} theme="outline" size="14" fill="#b2b2b2"/>*/}
              //             {/*    <span style={{ color: moment(item.endedAt).valueOf() < now ? '#E54D42' : null }}>*/}
              //             {/*      {*/}
              //             {/*        moment(item.endedAt).format('YYYY-MM-DD')*/}
              //             {/*      }*/}
              //             {/*      截止*/}
              //             {/*    </span>*/}
              //             {/*  </span>*/}
              //             {/*}*/}
              //             {/* <span className={styles.taskStatusMoudle}>
              //               <UserSwitchOutlined />完成人员:
              //               <span>{item.acomplish_usersName ? item.acomplish_usersName : '暂未完成'}</span>
              //             </span> */}
              //             {/* <span className={styles.taskStatusMoudle} onClick={() => {
              //               replyTaskMessage(item)
              //             }}>
              //               <MessageOutlined />
              //             </span> */}
              //           </div>
              //         </List.Item>
              //       )}
              //     />
              //   </InfiniteScroll>
              // </div>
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
            editingItem && editFlag && <TableDetail
              editingItem={editingItem}
              commentFreshFlag={commentFreshFlag}
              closeDrawer={ () => { seteditFlag(false) } }
            />
            // <div  className={`${styles.backlogDetailBody} targetElementForDrawerEditor`}>
            //   <BacklogComponent regionid={regionid} blockType={blockType} projectTaskid={project_taskid}
            //     statusMapList={statusMapList} defaultBoardid={editingItem?.boardid} queryData={queryData}
            //     editingItem={editingItem} showContent={editFlag}
            //     filterFetchObj={filterFetchObj}
            //     refreshHook={refreshHook}
            //     backlogList={backlogList}
            //     closeFunc={cancelBacklog}
            //     refreshTag={(boardidPram?: any) => {
            //       return fetchStatusList(boardidPram)
            //     }}
            //     onDeleteCard={(item) => {
            //       deleteCard({ uuid: item.uuid }).then((res) => {
            //         if (res.code === 0) {
            //           message.info('删除成功')
            //           const backlogListArray = backlogList.filter((element) => element.id !== item.id)
            //           setbacklogList(backlogListArray)
            //           settotal(total - 1)
            //           cancelBacklog()
            //         }
            //       })
            //     }}
            //   />

            //   <Comment
            //     editingItem={editingItem}
            //     commentFreshFlag={commentFreshFlag}
            //   />

            // </div>
          }
        </div>
      </div>

      {/* <Modal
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
      </Modal> */}
    </div>
  );
}

export default ProjectInformation
