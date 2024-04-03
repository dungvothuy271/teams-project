import React, { ForwardRefExoticComponent, useState, useImperativeHandle, forwardRef } from 'react'
import App, { glideDataGridGh } from 'teams-react-datasheet-canvas/dist/src/App';
import { updateCard, allColumns } from '../../services/project/block'
import { List } from 'antd';
import style from './groupDragCardPage.less'
// import dayjs from 'dayjs';

type GroupTablePageProps = {
  tableData: { [key: string] : any }[]
  columnsTable: any[]
  setTableData: React.Dispatch<React.SetStateAction<any[]>>
  boardid: number
}

type PositionDataType = {
  x: number;
  y: number;
  row: number;
}

type RefType = {
  concealMenu: () => void
}

const TablePage= (props: GroupTablePageProps, ref: React.Ref<RefType>) => {
  console.log(props, 'propspropspropsprops')
  const { columnsTable, tableData, setTableData, boardid } = props
  const [positionData, setPositionData] = useState<null | PositionDataType>(null)

  // const arrayToString = (arr, field) => {
  //   const resultString = []

  //   arr.map((item) => {
  //     resultString.push(item[field])
  //   })

  //   return resultString.join(',')
  // }

  const concealMenu = () => {
    setPositionData(null);
  }

  useImperativeHandle(ref, () => ({
    concealMenu,
  }));

  const onCellContextMenu = (cellInfo: glideDataGridGh.Item, e: glideDataGridGh.CellClickedEventArgs) => {
    e.preventDefault();
    console.log(e, cellInfo, 'onCellContextMenuonCellContextMenu');
    setPositionData({
        x: e.bounds.x,
        y: e.bounds.y - 20,
        row: cellInfo[1],
    })
  };

  const contextMenu = (positionData: PositionDataType) => {
    console.log(positionData, 'positionDatapositionData')
    const listData = ['删除一行'];
    return (
      <div
        style={{
          position: 'absolute',
          top: positionData.y,
          left: positionData.x,
          zIndex: 1000,
          backgroundColor: '#fff',
          cursor: 'pointer',
        }}
      >
          <List
              bordered
              dataSource={listData}
              renderItem={(item) => (
                  <List.Item onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      const currentData = tableData;
                      currentData.splice(positionData.row, 1);
                      setTableData(currentData);
                      setPositionData(null);
                  }}>
                      {item}
                  </List.Item>
              )}
          />
      </div>
    );
  }

  // useEffect(() => {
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
  // }, [])

  console.log(tableData, "tableDatatableDatatableData", tableData.length, columnsTable)
  return <div
    style={{ width: '100%', height: 'calc(100% - 50px)', position: 'relative', padding: '15px 10px' }}
  >
     {
      (tableData.length || columnsTable.length) && <App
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
            console.log(tableData[cell[1]], 'datadatadatadata', currentKey, newValue, cilumnsData);
            if (cilumnsData.id.data.title && tableData[cell[1]]) {
              const params = {
                // boardid: Number(cilumnsData.boardid.data.data),
                table_name: "board_card",
                uuid: tableData[cell[1]].uuid,
                data: {},
                // id: Number(cilumnsData.id.data.title.slice(1)),
              }
              if (typeof newValue.data === 'object' && newValue.data !== null) {
                params.data[currentKey] = (newValue.data as any).data
              } else {
                params.data[currentKey] = newValue.data
              }
              updateCard(params).then((res) => {
                if (currentKey === 'boardid' && res.code === 0) {
                  allColumns({
                    board_card_table: 'board_card',
                    // board_id: Number(params.data[currentKey]),
                    board_id: 0
                  }).then((resColumns) => {
                    if (resColumns.code === 0) {
                      const resColumnsData = resColumns.data;
                      const filterArray = ['statusName', 'category'];
                      const filterColumnsData = resColumnsData.filter(
                        (resColumnsDataItem) => filterArray.includes(resColumnsDataItem.name)
                      )

                      // console.log(filterColumnsData, tableData[cell[1]], 'filterColumnsDatafilterColumnsData')
                      filterColumnsData.map((filterColumnsDataItem) => {
                        if (tableData[cell[1]][filterColumnsDataItem.name] && filterColumnsDataItem.item) {
                          tableData[cell[1]][filterColumnsDataItem.name].data.allowedValues =
                          filterColumnsDataItem.item.values;
                        }
                      })
                    }
                  })
                }
              })
            }
            setTableData(tableData.concat([]));
          }
        }}
        // title={[
        //     {
        //       title: "编号",
        //       id: "numberCode",
        //       width: 150
        //     },
        //     {
        //       title: "标题",
        //       id: "titleText",
        //       width: 150
        //     },
        //     {
        //       title: "描述",
        //       id: "describe",
        //       width: 150
        //     },
        //     {
        //       title: "类型",
        //       id: "selectType",
        //       width: 150
        //     },
        //     {
        //       title: "所属项目",
        //       id: "projectOwner",
        //       width: 150
        //     },
        //     {
        //       title: "截止时间",
        //       id: "endTime",
        //       width: 150
        //     },
        //     {
        //       title: "模块",
        //       id: "module",
        //       width: 150
        //     },
        //     {
        //       title: "状态",
        //       id: "status",
        //       width: 150
        //     },
        //     {
        //       title: "优先级",
        //       id: "priority",
        //       width: 150
        //     },
        //     {
        //       title: "创建人",
        //       id: "creater",
        //       width: 150
        //     },
        //     {
        //       title: "执行人",
        //       id: "operator",
        //       width: 150
        //     },
        //     {
        //       title: "更新时间",
        //       id: "updateTime",
        //       width: 150
        //     },
        //     {
        //       title: "创建时间",
        //       id: "creationTime",
        //       width: 150
        //     },
        // ]}
        onCellContextMenu={onCellContextMenu}
        title={columnsTable.filter((item) => item.name !== 'uuid')}
        data={tableData}
        minColumnWidth={150}
        rows={tableData.length}
        // getCellContent={tableData.length ? getData : null}
      />
    }
    {
      positionData && contextMenu(positionData)
    }
  </div>
}

const GroupTablePageForward = forwardRef(TablePage)

export default GroupTablePageForward
