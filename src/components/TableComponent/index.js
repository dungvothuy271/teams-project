import React, { useRef, useEffect } from 'react';
import { DynamicDataSheetGrid, columnsBuild } from 'react-datasheet-grid-teams';
import 'react-datasheet-grid-teams/dist/style.css';

import {
  getModuleList,
  getPhaseList,
  getMajorList,
  getGroupRole,
  getContentList,
  postWorkTimeList,
} from '../../API/api';

const TableComponent = ({ data, columns, onColumnsChange, onDataChange }) => {
  const optionsMap = useRef({});

  const setColumnOptions = (columns, colName, list = [], rowIndex) => {
    const options = list.map((item) => ({
      label: colName === 'module' ? item.tag : item.name,
      value: item.id,
    }));
    const index = columns.findIndex((col) => col.key === colName);
    if (index > -1) {
      const targetColumn = columns[index];
      targetColumn.options = options;
      columns.splice(index, 1, targetColumn);
      onColumnsChange([...columns]);
      //   setColumns([...columns], () => {
      //     data[rowIndex]['module'] = options[0].value;
      //   });
    }
  };

  const getOptionsByTaskId = (taskid, rowIndex) => {
    optionsMap[taskid] = true;
    getModuleList({
      taskid,
    }).then((res) => {
      setColumnOptions(columns, 'module', res.data, rowIndex);
    });
    getPhaseList({
      taskid,
    }).then((res) => {
      setColumnOptions(columns, 'node_phase', res.data);
    });
    getMajorList({
      taskid,
    }).then((res) => {
      setColumnOptions(columns, 'major_name', res.data);
    });
    getGroupRole({
      taskid,
    }).then((res) => {
      setColumnOptions(columns, 'projectrole', res.data);
    });
    getContentList({
      taskid,
    }).then((res) => {
      setColumnOptions(columns, 'title', res.data);
    });
  };
  const getProjectList = async () => {
    const res = await postWorkTimeList({});
    setColumnOptions(columns, 'projectid', res.data);
  };
  const handleDataChange = (values, opt) => {
    onDataChange(values);
  };
  const handleCellChange = ({ cell }) => {
    if (!cell) {
      return;
    }
    if (cell.colId === 'projectid') {
      if (!data[cell.row]) {
        return;
      }
      const taskId = data[cell.row].projectid;
      taskId && !optionsMap[taskId] && getOptionsByTaskId(taskId, cell.row);
    }
  };

  useEffect(() => {
    getProjectList();
  }, []);

  return (
    <DynamicDataSheetGrid
      value={data}
      onChange={handleDataChange}
      onActiveCellChange={handleCellChange}
      columns={columnsBuild(columns)}
    />
  );
};

export default TableComponent;
