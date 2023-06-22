import { useState, useEffect, useRef, useMemo } from 'react';
// import {
//   DataSheetGrid,
//   checkboxColumn,
//   textColumn,
//   keyColumn,
//   intColumn,
//   dateColumn,
// } from 'react-datasheet-grid';
import { DynamicDataSheetGrid, DataSheetGrid, columnsBuild } from 'react-datasheet-grid-teams';
import 'react-datasheet-grid-teams/dist/style.css';
import {
  getTitleList,
  getContentList,
  postWorkTimeList,
  subWorKlog,
  postListData,
  getModuleList,
  getPhaseList,
  getMajorList,
  getGroupRole,
} from '../../API/api';
import Select from 'react-select';
import { Skeleton, Spin, Button, Modal } from 'antd';
// import { connect } from 'react-redux';
// import Select from 'react-select';

// Import the style only once in your app!
// import 'react-datasheet-grid/dist/style.css';

export default function Example(props) {
  console.log(props);
  const [data, setData] = useState([]);
  const optionsMap = useRef({});
  const [columns, setColumns] = useState([
    // { ...keyColumn('active', checkboxColumn), title: 'Active' },
    {
      title: '',
      key: 'checkbox',
      type: 'checkbox',
      maxWidth: 80,
      minWidth: 80,
      align: 'center',
      defaultValue: true,
    },
  ]);
  // const mapStateToProps = (state) => {
  //   console.log(state); // state
  //   console.log(arguments[1]); // undefined
  // };
  // const columnTypeMap = {
  //   text: textColumn,
  //   // text_multiple: textareaColumn,
  //   number: intColumn,
  //   select: Select,
  //   // select_multiple: selectMultipleColumn,
  //   date: dateColumn,
  //   checkbox: checkboxColumn,
  //   // radio: radioColumn,
  //   // user: selectUserColumn,
  //   // button: buttonColumn,
  //   // tag: tagsColumn,
  // };
  // useEffect(() => {
  //   // setData([...data, {}]);
  //   setData(props.data);
  //   console.log(data);
  // }, [props.data]);
  // useEffect(() => {
  //   props.onChange(data);
  // }, [data]);
  const checkedItems = useMemo(() => {
    return data.filter((item) => item.checkbox);
  }, [data]);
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
      setColumns([...columns], () => {
        debugger;
        data[rowIndex]['module'] = options[0].value;
      });
    }
  };
  const getProjectList = async (columns) => {
    const res = await postWorkTimeList(props.projectName);
    setColumnOptions(columns, 'projectname', res.data);
  };
  useEffect(() => {
    getTitleList(props.columns).then((res) => {
      console.log('获取所有数据', res);
      console.log('获取表头数据', res.data.columns);
      console.log(res.data.columns);
      const cols = [...columns].concat(res.data.columns);
      setColumns(cols);
      res.data.sourceData === [] ? setData(res.data.sourceData) : setData([{}, {}, {}, {}]);
      getProjectList(cols);
    });

    // getContentList(props.content);
  }, []);
  setTimeout(() => {
    console.log(columns);
  }, 100);

  const addRow = () => {
    console.log('add');
    setData([...data, {}]);
    // setRow(++row);
    console.log(data);
  };
  const deleteRow = () => {
    const uuids = checkedItems.filter((item) => item.uuid);
    Modal.confirm({
      title: '温馨提示',
      content: uuids.length ? '已选内容包含日报，您确定要删除吗？' : '您确定要删除吗？',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        const selectedIndexs = data.reduce((memo, item, index) => {
          if (item.checkbox) {
            memo.push(index);
          }
          return memo;
        }, []);
        const newData = data.filter((item, index) => {
          if (!selectedIndexs.includes(index)) {
            return true;
          }
          return false;
        });
        setData(newData);
      },
    });
  };
  const copyRow = () => {
    Modal.confirm({
      title: '温馨提示',
      content: '是否复制数据到所选行下方？',
      okText: '确定',
      cancelText: '取消',
      onOk() {
        const selectedIndexs = checkedItems.map((item, index) => index);
        const lastIndex = selectedIndexs[selectedIndexs.length - 1];
        const rowsData = selectedIndexs.map((index) => {
          return { ...data[index] };
        });
        data.splice(lastIndex + 1, 0, ...rowsData);

        setData([...data]);
      },
    });
  };
  const submit = () => {
    console.log('submit');
    console.log(data);
    // postListData();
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

  const handleDataChange = (values, opt) => {
    console.log('change data');
    // const rowIndex = opt[0].fromRowIndex;
    // const taskId = values[rowIndex].projectname;
    // getOptionsByTaskId(taskId);
    console.log(values);
    setData(values);
  };

  const handleCellChange = ({ cell }) => {
    if (!cell) {
      return;
    }
    if (cell.colId === 'projectname') {
      if (!data[cell.row]) {
        return;
      }
      const taskId = data[cell.row].projectname;
      taskId && !optionsMap[taskId] && getOptionsByTaskId(taskId, cell.row);
    }
  };

  return (
    <div>
      <div className="right">
        <Button type="primary" onClick={addRow}>
          新增
        </Button>
        <Button type="primary" onClick={copyRow} disabled={checkedItems.length === 0}>
          复制行
        </Button>
        <Button onClick={deleteRow} disabled={checkedItems.length === 0}>
          删除
        </Button>
      </div>
      <DynamicDataSheetGrid
        value={data}
        onChange={handleDataChange}
        onActiveCellChange={handleCellChange}
        columns={columnsBuild(columns)}
      />
      {/* {columns.length > 1 ? (
        <DynamicDataSheetGrid value={data} onChange={setData} columns={columnsBuild(columns)} />
      ) : (
        <Skeleton active />
        // <Spin />
      )} */}
      <Button type="primary" className="submit" onClick={submit}>
        提交
      </Button>
    </div>
  );
}
