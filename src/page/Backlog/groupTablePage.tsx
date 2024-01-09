import React, { useEffect, useState, useMemo, useRef } from 'react'
import App, { glideDataGridGh } from 'teams-react-datasheet-canvas/dist/src/App';
import { groupRegionListProject, getTag, allMember, memberList, allColumns, allCardData } from '../../services/project/block'
import style from './groupDragCardPage.less'
// import dayjs from 'dayjs';
const { GridCellKind } = glideDataGridGh;

type GroupTablePageProps = {
  backlogList: any[]
  getCard: (item?: { [key: string]: any }) => void
  gradeOption: { [key: string]: any }[]
  boardid: number
}

const GroupTablePage: React.FC<GroupTablePageProps> = (props) => {
  console.log(props, 'propspropspropsprops')
  const { backlogList, getCard, gradeOption, boardid } = props
  const [tableData, setTableData] = useState([])

  const arrayToString = (arr, field) => {
    const resultString = []

    arr.map((item) => {
      resultString.push(item[field])
    })

    return resultString.join(',')
  }

  const arrayToOption = (arr: { [key: string]: any }[], currentData: number) => {
    let resultText = ''
    const resultArr = arr.map((item) => {
      if (item.value === currentData) {
        resultText = item.label
      }
      return {label: item.label, value: item.value }
    })

    return { resultArr, resultText }
  }

  useEffect(() => {
    allColumns({ board_card_table: 'board_card', board_id: boardid }).then((res) => {
      console.log(res, 'boardidboardid')
    })
    // allCardData({
    //   board_card_table: 'board_card',
    //   and_filters: [
    //     {
    //         filter_key: 'boardid',
    //         filter_value: String(boardid),
    //         filter_type: 5,
    //         is_array: true,
    //         is_null: true,
    //         is_single: false
    //     }
    // ],
    // }).then((res) => {
    //   console.log(res, 'cardcardcardcard')
    // })
  }, [])

  useEffect(() => {
    if (backlogList.length) {
      const tableDataCurrent = backlogList.map((item) => {
        const arrOptionResult = arrayToOption(gradeOption, item.priority)
        return {
            numberCode: {
                kind: GridCellKind.Custom,
                allowOverlay: false,
                copyData: "#" + item.id,
                readonly: true,
                data: {
                    kind: "button-cell",
                    backgroundColor: ["transparent", "transparent"],
                    color: ["#000000", "#000000"],
                    borderColor: "transparent",
                    borderRadius: 9,
                    title: "#" + item.id,
                    iconColor: ["#000000", "#007AEB"],
                    iconTitle: "详情",
                    onClick: (e) => {
                      // e.stopPropagation();
                      getCard(item)
                    },
                },
            },
            titleText: {
              kind: GridCellKind.Text,
              allowOverlay: true,
              readonly: false,
              // allowWrapping: true,
              data: item.title,
              displayData: item.title,
              copyData: item.title,
            },
            describe: {
              kind: GridCellKind.Custom,
                allowOverlay: false,
                copyData: '查看描述',
                readonly: true,
                data: {
                    kind: "button-cell",
                    backgroundColor: ["transparent", "transparent"],
                    color: ["#000000", "#007aeb"],
                    borderColor: "transparent",
                    borderRadius: 9,
                    title: '查看描述',
                    onClick: () => getCard(item),
                },
            },
            selectType: {
              // kind: GridCellKind.Custom,
              // // readonly: false,
              // allowOverlay: true,
              // // displayData: "单选1111111111",
              // // copyData: "单选1111111111",
              // data: {
              //   kind: "antd-single-select",
              //   allowedValues: ["单选1111111111", "单选2", "单选3", "单选4", "单选5"],
              //   value: "单选1111111111",
              // },
              kind: GridCellKind.Custom,
              readonly: false,
              allowOverlay: true,
              displayData: item.type || '',
              copyData: item.type || '',
              data: {
                kind: "antd-single-select",
                allowedValues: ['微任务', '缺陷'],
                data: item.type || '',
                displayData: item.type || ''
              }
            },
            projectOwner: {
              kind: GridCellKind.Custom,
              // readonly: false,
              allowOverlay: true,
              displayData: String(item.boardid),
              copyData: String(item.boardid),
              data: {
                kind: "antd-single-select",
                allowedValues: (value: string) => {
                  return groupRegionListProject({
                    page: 1,
                    num: 20,
                    regionid: item.boardid,
                  }).then((res) => {
                    console.log(res, 'resresresresres')
                    if (res.code === 0) {
                      const resData = res.data.res;
                      const projectData = resData.map((resDataItem) => ({ label: resDataItem.name, value: resDataItem.boardid }));
                      return projectData;
                    } else {
                      return []
                    }
                  })
                },
                data: String(item.boardid),
                displayData: String(item.boardid),
              },
            },
            endTime: {
              kind: GridCellKind.Custom,
              allowOverlay: true,
              copyData: item.endedAt ? new Date(item.endedAt).toISOString() : null,
              data: {
                  kind: "date-picker-cell",
                  date: item.endedAt ? new Date(item.endedAt) : null,
                  displayDate: item.endedAt ? new Date(item.endedAt).toISOString() : null,
                  format: "date",
              },
            },
            module: {
              kind: GridCellKind.Custom,
              readonly: false,
              allowOverlay: true,
              // displayData: "多选111111111",
              // copyData: item.tags ? arrayToString(item.tags, 'id') : '',
              copyData: item.category,
              data: {
                kind: "antd-multi-select",
                allowedValues: (value: string) => {
                  return getTag({
                    id: item.boardid,
                  }).then((res) => {
                    console.log(res, 'resresresresres')
                    if (res.code === 0) {
                      const resData = res.data;
                      const projectData = resData.map((resDataItem) => ({ label: resDataItem.tag, value: resDataItem.id }));
                      return projectData;
                    } else {
                      return []
                    }
                  })
                },
                // data: item.tags ? arrayToString(item.tags, 'id') : '',
                // displayData: item.tags ? arrayToString(item.tags, 'tag'): ''
                data: item.category,
                displayData: item.category,
              },
            },
            status: {
              kind: GridCellKind.Custom,
              // readonly: false,
              allowOverlay: true,
              // displayData: "单选1111111111",
              copyData: item.statusName,
              data: {
                kind: "antd-single-select",
                allowedValues: [],
                data: item.statusName,
                displayData: item.statusName,
              },
            },
            priority: {
              kind: GridCellKind.Custom,
              // readonly: false,
              allowOverlay: true,
              // displayData: "单选1111111111",
              copyData: String(item.priority),
              data: {
                kind: "antd-single-select",
                allowedValues: arrOptionResult.resultArr,
                data: String(item.priority),
                displayData: arrOptionResult.resultText,
              },
            },
            creater: {
              kind: GridCellKind.Custom,
              // readonly: false,
              allowOverlay: true,
              // displayData: "单选1111111111",
              copyData: String(item.userid),
              data: {
                kind: "antd-single-select",
                allowedValues: (value: string) => {
                  return allMember({
                    page: 1,
                    num: 30,
                    group_id: item.group_id,
                    key: value,
                  }).then((res) => {
                    console.log(res, 'resresresresres')
                    if (res.code === 0) {
                      const resData = res.data.res;
                      const projectData = resData.map((resDataItem) => ({ label: resDataItem.nick, value: resDataItem.user_id }));
                      return projectData;
                    } else {
                      return []
                    }
                  })
                },
                data: String(item.userid),
                displayData: item.owner_user_name || '',
              },
            },
            operator: {
                kind: GridCellKind.Custom,
                readonly: false,
                allowOverlay: true,
                // displayData: "多选111111111",
                // copyData: item.accept_users_info ? arrayToString(item.accept_users_info, 'userid') : '',
                copyData: item.accept_users,
                data: {
                  kind: "antd-multi-select",
                  allowedValues: (value: string) => {
                    return memberList({
                      page: 1,
                      num: 30,
                      group_id: item.group_id,
                      key: value,
                    }).then((res) => {
                      console.log(res, 'resresresresres')
                      if (res.code === 0) {
                        const resData = res.data;
                        const projectData = resData.map((resDataItem) => ({ label: resDataItem.nickname, value: resDataItem.uid }));
                        return projectData;
                      } else {
                        return []
                      }
                    })
                  },
                  // data: item.accept_users_info ? arrayToString(item.accept_users_info, 'userid') : '',
                  // displayData: item.accept_users_info ? arrayToString(item.accept_users_info, 'name') : '',
                  data: item.accept_users,
                  displayData: item.accept_users,
                },
            },
            // number: {
            //     kind: GridCellKind.Custom,
            //     allowOverlay: true,
            //     copyData: "4",
            //     data: {
            //         kind: "number-input-cell",
            //         data: 123,
            //         displayData: '123',
            //     },
            // },
            updateTime: {
              kind: GridCellKind.Custom,
              allowOverlay: true,
              copyData: new Date(item.updatedAt).toISOString(),
              data: {
                  kind: "date-picker-cell",
                  date: new Date(item.updatedAt),
                  displayDate: new Date(item.updatedAt).toISOString(),
                  format: "date",
              },
            },
            creationTime: {
              kind: GridCellKind.Custom,
              allowOverlay: true,
              copyData: new Date(item.createdAt).toISOString(),
              data: {
                  kind: "date-picker-cell",
                  date: new Date(item.createdAt),
                  displayDate: new Date(item.createdAt).toISOString(),
                  format: "date",
              },
            },
        }
      })

      setTableData(tableDataCurrent)
    }
  }, [backlogList])
  // const getData = ([col, row]: Item): GridCell => {
  //   const person = tableData[row];
  //   if (col === 0) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.numberCode.data,
  //       allowOverlay: false,
  //       copyData: person.numberCode.data
  //     };
  //   } else if (col === 1) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.titleText.data,
  //       allowOverlay: false,
  //       copyData: person.titleText.data
  //     };
  //   } else if (col === 2) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.selectType.data,
  //       allowOverlay: false,
  //       copyData: person.selectType.data
  //     };
  //   } else if (col === 3) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.projectOwner.data,
  //       allowOverlay: false,
  //       copyData: person.projectOwner.data
  //     };
  //   } else if (col === 4) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.endTime.data,
  //       allowOverlay: false,
  //       copyData: person.endTime.data
  //     };
  //   } else if (col === 5) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.module.data,
  //       allowOverlay: false,
  //       copyData: person.module.data
  //     };
  //   } else if (col === 6) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.status.data,
  //       allowOverlay: false,
  //       copyData: person.status.data
  //     };
  //   } else if (col === 7) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.priority.data,
  //       allowOverlay: false,
  //       copyData: person.priority.data
  //     };
  //   } else if (col === 8) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.creater.data,
  //       allowOverlay: false,
  //       copyData: person.creater.data
  //     };
  //   } else if (col === 9) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.operator.data,
  //       allowOverlay: false,
  //       copyData: person.operator.data
  //     };
  //   } else if (col === 10) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.updateTime.data,
  //       allowOverlay: false,
  //       copyData: person.updateTime.data
  //     };
  //   } else if (col === 11) {
  //     return {
  //       kind: GridCellKind.Custom,
  //       data: person.creationTime.data,
  //       allowOverlay: false,
  //       copyData: person.creationTime.data
  //     };
  //   } else {
  //     throw new Error();
  //   }
  // }
  console.log(tableData, "tableDatatableDatatableData", tableData.length)
  return <div style={{ width: '100%', height: 'calc(100% - 50px)', position: 'relative', padding: '15px 10px' }}>
     {
      tableData.length && <App
        onCellEdited={(cell, newValue) => {
          console.log('Edit Cell', cell, newValue, tableData);
          if (tableData.length) {
              const cilumnsData = tableData[cell[1]];
              const currentKey = Object.keys(cilumnsData)[cell[0]];
              console.log('Edit Cell use', cilumnsData, currentKey,);
              cilumnsData[currentKey].data = newValue.data;
              if (newValue?.data && ((newValue?.data as any).data || (newValue?.data as any).date)) {
                  cilumnsData[currentKey].displayData = (newValue?.data as any)?.data;
                  if (cilumnsData[currentKey].copyData) {
                      cilumnsData[currentKey].copyData = (newValue?.data as any)?.data;
                  }
              } else if (newValue?.data !== undefined && typeof newValue?.data === 'string') {
                  cilumnsData[currentKey].displayData = newValue?.data;
                  if (cilumnsData[currentKey].copyData) {
                      cilumnsData[currentKey].copyData = newValue?.data;
                  }
              }
              // if (currentKey === 'multi') {
              //     cilumnsData['single'].data.allowedValues = (value: string) => {
              //         const newPromise = new Promise((resove) => {
              //             setTimeout(() => {
              //                 if (value) {
              //                     resove(["单选1", "单选2", "单选3"])
              //                 } else {
              //                     resove(["单选1" + (newValue?.data as any).data, "单选2" + (newValue?.data as any).data, "单选3" + (newValue?.data as any).data, "单选4", "单选5"])
              //                 }
              //             })
              //         })

              //         return newPromise
              //     }
              // }
              cilumnsData[currentKey] = { ...cilumnsData[currentKey] };
              tableData[cell[1]] = { ...tableData[cell[1]] };
              setTableData(tableData.concat([]));
              console.log(tableData, 'datadatadatadata');
          }
        }}
        title={[
            {
              title: "编号",
              id: "numberCode",
              width: 150
            },
            {
              title: "标题",
              id: "titleText",
              width: 150
            },
            {
              title: "描述",
              id: "describe",
              width: 150
            },
            {
              title: "类型",
              id: "selectType",
              width: 150
            },
            {
              title: "所属项目",
              id: "projectOwner",
              width: 150
            },
            {
              title: "截止时间",
              id: "endTime",
              width: 150
            },
            {
              title: "模块",
              id: "module",
              width: 150
            },
            {
              title: "状态",
              id: "status",
              width: 150
            },
            {
              title: "优先级",
              id: "priority",
              width: 150
            },
            {
              title: "创建人",
              id: "creater",
              width: 150
            },
            {
              title: "执行人",
              id: "operator",
              width: 150
            },
            {
              title: "更新时间",
              id: "updateTime",
              width: 150
            },
            {
              title: "创建时间",
              id: "creationTime",
              width: 150
            },
        ]}
        data={tableData}
        minColumnWidth={150}
        rows={tableData.length}
        // getCellContent={tableData.length ? getData : null}
    />
     }
  </div>
}

export default GroupTablePage
