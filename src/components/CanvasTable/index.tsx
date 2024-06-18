import React, { useState, useImperativeHandle, forwardRef, useRef } from 'react'
import App, { glideDataGridGh } from 'teams-react-datasheet-canvas/dist/src/App';
import { List } from 'antd';

type GroupTablePageProps = {
  tableData: { [key: string] : any }[]
  columnsTable: any[]
  setTableData: React.Dispatch<React.SetStateAction<any[]>>
  setSelectRows?: React.Dispatch<React.SetStateAction<number[]>>
  tableUpdateCallback?: (cell, newValue, cilumnsData, currentKey) => void
}

const {
  CompactSelection
} = glideDataGridGh

type PositionDataType = {
  x: number;
  y: number;
  row: number;
}

type RefType = {
  concealMenu: () => void
}

const TablePage= (props: GroupTablePageProps, ref: React.Ref<RefType>) => {
  const { columnsTable, tableData, setTableData, setSelectRows, tableUpdateCallback } = props
  const [positionData, setPositionData] = useState<null | PositionDataType>(null)
  const [gridSelection, setGridSelection] = React.useState({
    rows: CompactSelection.empty(),
    columns: CompactSelection.empty(),
  });
  const dataGridRef = useRef(null);
  const onGridSelectionChange = (newSelection: glideDataGridGh.GridSelection) => {
    const currentArray = gridSelection.rows.toArray()
    const end = newSelection?.rows?.last()
    console.log("ROW CHANGE", currentArray, newSelection.rows, newSelection?.rows?.first(), end, gridSelection);
    if ((newSelection?.rows?.first() !== null &&
      newSelection?.rows?.first()) ||
      (newSelection?.rows?.first() === 0 && end === 0)
    ) {
      if (!currentArray.includes(newSelection?.rows?.first())) {
        gridSelection.rows = gridSelection.rows.add(newSelection.rows.first());

        setGridSelection({ ...gridSelection });
        setSelectRows && setSelectRows(gridSelection?.rows?.toArray() || [])
      } else {
        gridSelection.rows = gridSelection.rows.remove(newSelection.rows.first());

        setGridSelection({ ...gridSelection });
        // if (newSelection.rows.first() === 0) {
          setSelectRows && setSelectRows(gridSelection?.rows?.toArray() || [])
        // } else {
        //   setSelectRows && setSelectRows(newSelection?.rows?.toArray() || [])
        // }
      }
    } else {
      setGridSelection(newSelection);
      setSelectRows && setSelectRows(newSelection?.rows?.toArray() || [])
    }
  };

  const concealMenu = () => {
    setPositionData(null);
  }

  const clearSelection = () => {
    setGridSelection({
      rows: CompactSelection.empty(),
      columns: CompactSelection.empty(),
    });
    setSelectRows && setSelectRows([])
  }

  useImperativeHandle(ref, () => ({
    concealMenu,
    clearSelection,
  }));

  const onCellContextMenu = (cellInfo: glideDataGridGh.Item, e: glideDataGridGh.CellClickedEventArgs) => {
    e.preventDefault();
    setPositionData({
        x: e.bounds.x,
        y: e.bounds.y - 70,
        row: cellInfo[1],
    })
  };

  const contextMenu = (positionData: PositionDataType) => {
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
                      clearSelection();
                  }}>
                      {item}
                  </List.Item>
              )}
          />
      </div>
    );
  }

  // FIXME 这里这样写是类型错了下一个版本改掉后下边代码删除
  const refProps = {
    ref: dataGridRef
  }

  console.log(tableData, "tableDatatableDatatableData", tableData.length, columnsTable)
  return <div
    style={{ width: '100%', height: '300px', position: 'relative', padding: '15px 10px' }}
  >
     {
      (columnsTable.length) && <App
        onCellEdited={(cell, newValue) => {
          console.log('Edit Cell', cell, newValue, tableData, columnsTable);
          if (tableData.length) {
            const cilumnsData = tableData[cell[1]];
            const currentKey = columnsTable[cell[0]]?.id;
            console.log('Edit Cell use', cilumnsData, currentKey,);
            cilumnsData[currentKey].data = newValue.data;
            if (newValue?.data && ((newValue?.data as any).data || (newValue?.data as any).date)) {
                cilumnsData[currentKey].displayData = String((newValue?.data as any)?.data);
                // if (cilumnsData[currentKey].copyData) {
                    cilumnsData[currentKey].copyData = String((newValue?.data as any)?.data);
                // }
            } else if (newValue?.data !== undefined && typeof newValue?.data === 'string') {
                cilumnsData[currentKey].displayData = String(newValue?.data);
                // if (cilumnsData[currentKey].copyData) {
                    cilumnsData[currentKey].copyData = String(newValue?.data);
                // }
            }
            cilumnsData[currentKey] = { ...cilumnsData[currentKey] };
            // tableData[cell[1]] = { ...tableData[cell[1]] };
            if (tableUpdateCallback) {
              tableUpdateCallback(cell, newValue, cilumnsData, currentKey);
            } else {
              setTableData(tableData.concat([]));
            }
          }
        }}
        onCellContextMenu={onCellContextMenu}
        // rowMarkers={'both'}
        title={columnsTable}
        data={tableData}
        minColumnWidth={150}
        rows={tableData.length}
        gridSelection={gridSelection}
        onGridSelectionChange={onGridSelectionChange}
        {...refProps}
      />
    }
    {
      positionData && contextMenu(positionData)
    }
  </div>
}

const GroupTablePageForward = forwardRef(TablePage)

export default GroupTablePageForward
