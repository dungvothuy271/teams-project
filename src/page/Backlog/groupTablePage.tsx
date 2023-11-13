import React, { useEffect, useState, useMemo, useRef } from 'react'
import App from 'teams-react-datasheet-canvas/dist/src/App';
import { GridCellKind, Item, GridCell } from 'teams-glide-data-grid-core';
import style from './groupDragCardPage.less'
import dayjs from 'dayjs';

type GroupTablePageProps = {
  backlogList: any[]
}

const GroupTablePage: React.FC<GroupTablePageProps> = (props) => {
  console.log(props, 'propspropspropsprops')
  const { backlogList } = props
  const [tableData, setTableData] = useState([])

  useEffect(() => {
    if (backlogList.length) {
      const tableDataCurrent = backlogList.map((item) => {
        return {
            numberCode: {
                // kind: GridCellKind.Custom,
                // readonly: false,
                // allowOverlay: true,
                // displayData: "#" + item.id,
                // data: "文本1",
                data: {
                    kind: "text-area-cell",
                    data: "#" + item.id,
                    displayData: "#" + item.id,
                },
            },
            titleText: {
              // kind: GridCellKind.Custom,
              // readonly: false,
              // allowOverlay: true,
              // displayData: item.title,
              // data: "文本1",
              data: {
                  kind: "text-area-cell",
                  data: item.title,
                  displayData: item.title,
              },
            },
            selectType: {
              // kind: GridCellKind.Custom,
              // // readonly: false,
              // allowOverlay: true,
              // displayData: "单选1111111111",
              // copyData: "单选1111111111",
              data: {
                kind: "antd-single-select",
                allowedValues: ["单选1111111111", "单选2", "单选3", "单选4", "单选5"],
                value: "单选1111111111",
              },
            },
            projectOwner: {
              // kind: GridCellKind.Custom,
              // // readonly: false,
              // allowOverlay: true,
              // displayData: "单选1111111111",
              // copyData: "单选1111111111",
              data: {
                kind: "antd-single-select",
                allowedValues: ["单选1111111111", "单选2", "单选3", "单选4", "单选5"],
                value: "单选1111111111",
              },
            },
            endTime: {
              // kind: GridCellKind.Custom,
              // allowOverlay: true,
              // copyData: dayjs(item.endedAt).format('YYYY/MM/DD'),
              data: {
                  kind: "date-picker-cell",
                  date: new Date(item.endedAt),
                  displayDate: new Date(item.endedAt).toISOString(),
                  format: "date",
              },
            },
            module: {
              // kind: GridCellKind.Custom,
              // readonly: false,
              // allowOverlay: true,
              // displayData: "多选111111111",
              // copyData: "多选111111111",
              data: {
                kind: "antd-multi-select",
                allowedValues: ["多选111111111", "多选2", "多选3", "多选4", "多选5"],
                value: "多选111111111",
              },
            },
            status: {
              // kind: GridCellKind.Custom,
              // // readonly: false,
              // allowOverlay: true,
              // displayData: "单选1111111111",
              // copyData: "单选1111111111",
              data: {
                kind: "antd-single-select",
                allowedValues: ["单选1111111111", "单选2", "单选3", "单选4", "单选5"],
                value: "单选1111111111",
              },
            },
            priority: {
              // kind: GridCellKind.Custom,
              // // readonly: false,
              // allowOverlay: true,
              // displayData: "单选1111111111",
              // copyData: "单选1111111111",
              data: {
                kind: "antd-single-select",
                allowedValues: ["单选1111111111", "单选2", "单选3", "单选4", "单选5"],
                value: "单选1111111111",
              },
            },
            creater: {
              // kind: GridCellKind.Custom,
              // // readonly: false,
              // allowOverlay: true,
              // displayData: "单选1111111111",
              // copyData: "单选1111111111",
              data: {
                kind: "antd-single-select",
                allowedValues: ["单选1111111111", "单选2", "单选3", "单选4", "单选5"],
                value: "单选1111111111",
              },
            },
            operator: {
                // kind: GridCellKind.Custom,
                // readonly: false,
                // allowOverlay: true,
                // displayData: "多选111111111",
                // copyData: "多选111111111",
                data: {
                  kind: "antd-multi-select",
                  allowedValues: ["多选111111111", "多选2", "多选3", "多选4", "多选5"],
                  value: "多选111111111",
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
              // kind: GridCellKind.Custom,
              // allowOverlay: true,
              // copyData: dayjs(new Date(item.updatedAt)).format('YYYY/MM/DD'),
              data: {
                  kind: "date-picker-cell",
                  date: new Date(item.updatedAt),
                  displayDate: new Date(item.updatedAt).toISOString(),
                  format: "date",
              },
            },
            creationTime: {
              // kind: GridCellKind.Custom,
              // allowOverlay: true,
              // copyData: dayjs(new Date(item.createdAt)).format('YYYY/MM/DD'),
              data: {
                  kind: "date-picker-cell",
                  date: new Date(item.createdAt),
                  displayDate: new Date(item.createdAt).toISOString(),
                  format: "date",
              },
            },
        }
      })

      // setTableData(tableDataCurrent)
    }
  }, [backlogList])
  const getData = ([col, row]: Item): GridCell => {
    const person = tableData[row];
    if (col === 0) {
      return {
        kind: GridCellKind.Custom,
        data: person.numberCode.data,
        allowOverlay: false,
        copyData: person.numberCode.data
      };
    } else if (col === 1) {
      return {
        kind: GridCellKind.Custom,
        data: person.titleText.data,
        allowOverlay: false,
        copyData: person.titleText.data
      };
    } else if (col === 2) {
      return {
        kind: GridCellKind.Custom,
        data: person.selectType.data,
        allowOverlay: false,
        copyData: person.selectType.data
      };
    } else if (col === 3) {
      return {
        kind: GridCellKind.Custom,
        data: person.projectOwner.data,
        allowOverlay: false,
        copyData: person.projectOwner.data
      };
    } else if (col === 4) {
      return {
        kind: GridCellKind.Custom,
        data: person.endTime.data,
        allowOverlay: false,
        copyData: person.endTime.data
      };
    } else if (col === 5) {
      return {
        kind: GridCellKind.Custom,
        data: person.module.data,
        allowOverlay: false,
        copyData: person.module.data
      };
    } else if (col === 6) {
      return {
        kind: GridCellKind.Custom,
        data: person.status.data,
        allowOverlay: false,
        copyData: person.status.data
      };
    } else if (col === 7) {
      return {
        kind: GridCellKind.Custom,
        data: person.priority.data,
        allowOverlay: false,
        copyData: person.priority.data
      };
    } else if (col === 8) {
      return {
        kind: GridCellKind.Custom,
        data: person.creater.data,
        allowOverlay: false,
        copyData: person.creater.data
      };
    } else if (col === 9) {
      return {
        kind: GridCellKind.Custom,
        data: person.operator.data,
        allowOverlay: false,
        copyData: person.operator.data
      };
    } else if (col === 10) {
      return {
        kind: GridCellKind.Custom,
        data: person.updateTime.data,
        allowOverlay: false,
        copyData: person.updateTime.data
      };
    } else if (col === 11) {
      return {
        kind: GridCellKind.Custom,
        data: person.creationTime.data,
        allowOverlay: false,
        copyData: person.creationTime.data
      };
    } else {
      throw new Error();
    }
  }
  console.log(tableData, "tableDatatableDatatableData", tableData.length)
  return <div style={{ width: '100%', height: 'calc(100% - 50px)', position: 'relative', padding: '15px 10px' }}>
     <App
          title={[
              {
                title: "编号",
                id: "numberCode",
                width: 100
              },
              {
                title: "标题",
                id: "titleText",
                width: 100
              },
              {
                title: "类型",
                id: "selectType",
                width: 100
              },
              {
                title: "所属项目",
                id: "projectOwner",
                width: 100
              },
              {
                title: "截止时间",
                id: "endTime",
                width: 100
              },
              {
                title: "模块",
                id: "module",
                width: 100
              },
              {
                title: "状态",
                id: "status",
                width: 100
              },
              {
                title: "优先级",
                id: "priority",
                width: 100
              },
              {
                title: "创建人",
                id: "creater",
                width: 100
              },
              {
                title: "执行人",
                id: "operator",
                width: 100
              },
              {
                title: "更新时间",
                id: "updateTime",
                width: 100
              },
              {
                title: "创建时间",
                id: "creationTime",
                width: 100
              },
          ]}
          data={tableData}
          rows={tableData.length}
          getCellContent={tableData.length ? getData : null}
      />
  </div>
}

export default GroupTablePage
