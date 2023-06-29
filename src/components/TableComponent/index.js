import React from 'react';
import { DynamicDataSheetGrid, columnsBuild } from 'react-datasheet-grid-teams';
import 'react-datasheet-grid-teams/dist/style.css';

const TableComponent = ({ columns, data, onDataChange = () => {}, onAddRow = () => {} }) => {
  const projectColName = 'projectname';

  const isProjectNameChanged = (values, rowIndex) => {
    const oldRowData = data[rowIndex];
    const newRowData = values[rowIndex];
    if (oldRowData?.[projectColName] !== newRowData?.[projectColName]) {
      return true;
    }
    return false;
  };

  const handleDataChange = (values, opt) => {
    const { fromRowIndex: rowIndex } = opt[0];
    let options = {};
    // 是否项目名称发生了变化
    if (isProjectNameChanged(values, rowIndex)) {
      options = {
        name: values[rowIndex][projectColName],
        rowIndex,
      };
    }
    onDataChange(values, options);
  };

  return (
    <DynamicDataSheetGrid
      addRowsComponent={false}
      height={document.documentElement.clientHeight - 180}
      // createRow={onAddRow}
      value={data}
      onChange={handleDataChange}
      // onActiveCellChange={handleCellChange}
      columns={columnsBuild(columns)}
    />
  );
};

export default TableComponent;
