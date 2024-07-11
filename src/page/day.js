import { useState, useEffect, useMemo, useRef } from 'react';
import { Button, Checkbox, Modal, message, Skeleton } from 'antd';
import './day.css';
import { getTitleList, postListData, getNetWorkTime, getAllNetWorkTime } from '../API/api';
import TablePage from '../components/CanvasTable/index';
import { DayEnum, getDayColumns as getColumns } from '../utils/data';
import _ from 'lodash';
import {
  formatTableSelectData,
  formatDate,
  getDateWithHms,
  getUrlSearchParams,
  getDay,
  validateData,
} from '../utils';
import { useRowData, useSubscribe } from '../hooks';
import React from 'react';
import { transferTable, mergeObject } from '../utils/help';

let initOptions = null
let changeDay = false
let variableColumns = []
let filterArray= ['checkbox', 'taskid', 'title', 'innernumber', 'work_category']
let initFetchData = null

const Day = () => {
  const [day, setDay] = useState(DayEnum.today);
  const [collapse, setCollapse] = useState(true);
  const [loading, setLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [date, setDate] = useState('');
  const [data, setData] = useState([]);
  const [selectRows, setSelectRows] = useState([])
  const [columns, setColumns] = useState([])
  // const checkedItems = useMemo(() => {
  //   return data.filter((item) => item.checkbox);
  // }, [data]);
  const tableRef = useRef();
  const totalHours = useMemo(() => {
    return data.reduce((memo, item) => memo + Number(item.innernumber.data.data || 0), 0);
  }, [data]);

  const syncGroupRef = useRef(false);
  const notShowModalRef = useRef(false);
  const { getDefaultRowData, getDefaultOptionSum, getOptionsByTaskName, getTaskIdByName } =
    useRowData();
  const { subscribe, unsubscribe, subscribeStatus } = useSubscribe();

  const setSelectOptionsByData = async (_data) => {
    // const projectOptions = await getProjectOptions();
    // const titleOptions = getTitleOptions(_data);
    const newData = await Promise.all(
      _data.map(async (item) => {
        // FIXME 这里如果太多条有可能有性能问题
        const { moduleOptions, phaseOptions, categoryOptions, roleOptions } =
          await getOptionsByTaskName(item.taskid);
        const optionMap = {
          module: moduleOptions,
          node_phase: phaseOptions,
          major_name: categoryOptions,
          projectrole: roleOptions,
        }
        variableColumns.map((item) => {
          if (optionMap[item.id]) {
            item.options = optionMap[item.id]
          }
        })
        const singleItem = transferTable(variableColumns, item);
        console.log(item, "initOptionsinitOptionsinitOptions", _data, '----', singleItem, variableColumns)
        // return {
        //   ...item,
        //   selectOptions: {
        //     taskid: initOptions,
        //     module: moduleOptions,
        //     node_phase: phaseOptions,
        //     major_name: categoryOptions,
        //     projectrole: roleOptions,
        //     // title: titleOptions,
        //     // if_same: ifSameOptions,
        //   },
        // };

        return singleItem;
      }),
    );

    return newData;
  };

  useMemo(async () => {
    if (initOptions) {
      if (collapse) {
        setColumns(getColumns(initOptions).filter((col) =>
          filterArray.includes(col.name),
        ));
      } else {
        const currentColumns = getColumns(initOptions)
        // const _data = await setSelectOptionsByData(initFetchData);
        // console.log(_data, '_data_data', initFetchData)

        // 这个替换已经是错的了
        // _data.map((item) => {
        //   if (!item.work_category) {
        //     item.work_category = "直接"
        //   }
        // })

        // updateData(_data);
        return setColumns(currentColumns);
      }
    }
  }, [collapse, initOptions]);

  useEffect(() => {
    getNetWorkTime().then((val) => {
      setDate(val);
    });
  }, []);

  const updateData = (values) => {
    setData(values);
    setTimeout(() => {
      setData(values);
    }, 50);
  };

  const getYesterdayData = () => {
    Modal.confirm({
      content: '您确定进行昨日补填吗？',
      onOk() {
        setDay(DayEnum.yesterday);
      },
    });
  };
  const returnToday = () => {
    setDay(DayEnum.today);
  };
  const copyYestdayData = () => {
    Modal.confirm({
      content: '确定将昨日日报复制到下方？',
      async onOk() {
        let yesterdayData = await getInitData(DayEnum.yesterday, true);
        const createAt = await getNetWorkTime();
        yesterdayData = yesterdayData.map((item) => {
          delete item.module
          delete item.location
          delete item.outernumber
          delete item.uuid
          console.log(item, 'data[index]data[index]')
          return {
            ...item,
            create_at: createAt,
          };
        });
        if (yesterdayData.length) {
          initFetchData = initFetchData.concat(yesterdayData)
          const _data = await setSelectOptionsByData(yesterdayData);
          updateData(data.concat(_data));
        } else {
          message.warning('昨日未填!')
        }
      },
    });
  };

  // 获取表格默认数据
  const getInitData = async (_day, isCopy = false) => {
    let startAt = 0;
    let endAt = 0;
    startAt = await getNetWorkTime(_day);
    endAt = startAt;

    const res = await getTitleList({
      type: '日报',
      startAt,
      endAt,
    });
    let weekDefaultOption = res?.data?.columns || []
    initOptions = []
    initOptions = await getDefaultOptionSum(weekDefaultOption)
    variableColumns = getColumns(initOptions)
    // .filter((col) =>
    //   filterArray.includes(col.name),
    // )
    const createAt = await getNetWorkTime();
    const resData = res.data.sourceData;
    if (!isCopy) {
      resData.map((item) => {
        if (item.create_at) {
          item.create_at_preview = item.create_at
        }
      })
    }
    if (resData.length === 0) {
      if (isCopy) {
        return [];
      } else {
        const defaultRowData = await getDefaultRowData(_day);
        return [{ ...defaultRowData }];
      }
    }
    return formatTableSelectData(resData).map((item) => {
      return {
        ...item,
        create_at: isCopy ? createAt : formatDate(item.create_at),
      };
    });
  };

  // const handleAddRow = () => {
  //   return addNewRow(DayEnum.today);
  // };

  const addRow = async () => {
    let newRowData = await getDefaultRowData(day);
    console.log(newRowData, 'newRowDatanewRowData')
    // initFetchData && initFetchData.push(newRowData)
    initFetchData.push(newRowData)
    const _data = await setSelectOptionsByData([newRowData]);
    updateData(data.concat(_data));
    // setTimeout(() => {
    //   document.querySelector('.dsg-container').scrollTop = 10000;
    // }, 100);
  };
  const deleteRow = () => {
    const uuids = data.filter((item, index) => item.uuid && selectRows.includes(index));
    Modal.confirm({
      title: uuids ? '已选内容包含日报，您确定要删除吗？' : '您确定要删除吗？',
      onOk() {
        console.log(selectRows, 'selectRowsselectRowsselectRows')
        // const selectedIndexs = data.reduce((memo, item, index) => {
        //   if (item.checkbox) {
        //     memo.push(index);
        //   }
        //   return memo;
        // }, []);
        initFetchData = initFetchData.filter((item, index) => {
          if (!selectRows.includes(index)) {
            return true;
          }
          return false;
        });
        const newData = data.filter((item, index) => {
          if (!selectRows.includes(index)) {
            return true;
          }
          return false;
        });
        setData(newData);
        if (tableRef.current) {
          tableRef.current.clearSelection();
        }
      },
    });
  };
  const copyRow = () => {
    Modal.confirm({
      content: '是否复制数据到所选行下方？',
      async onOk() {
        const createAt = await getNetWorkTime();
        // const selectedIndexs = data
        //   .map((item, index) => (item.checkbox ? index : -1))
        //   .filter((item) => item !== -1);
        const lastIndex = selectRows[selectRows.length - 1];
        const rowsData = selectRows.map((itemIndex) => {
          let deepCopy = _.cloneDeep(data[itemIndex]);
          const newCopyObj = { ...deepCopy, create_at: createAt }
          newCopyObj.create_at_preview = null
          delete newCopyObj.module
          delete newCopyObj.location
          delete newCopyObj.outernumber
          console.log(newCopyObj, 'data[index]data[index]')
          return newCopyObj;
        });
        data.splice(lastIndex + 1, 0, ...rowsData);

        if (tableRef.current) {
          tableRef.current.clearSelection();
        }

        setData([...data]);
      },
    });
  };

  // const handleProjectChange = async (values, options) => {
  //   const { moduleOptions, phaseOptions, categoryOptions, roleOptions } =
  //     await getOptionsByTaskName(options.name);
  //   let targetRowData = values[options.rowIndex];
  //   const defaultRowData = await getDefaultRowData(day, options.name);
  //   targetRowData = {
  //     ...targetRowData,
  //     ...defaultRowData,
  //     selectOptions: {
  //       ...targetRowData.selectOptions,
  //       module: moduleOptions,
  //       node_phase: phaseOptions,
  //       major_name: categoryOptions,
  //       projectrole: roleOptions,
  //     },
  //   };
  //   values[options.rowIndex] = targetRowData;

  //   return values;
  // };

  // const handleDataChange = async (values, options) => {
  //   console.log(values, options, "handleDataChangehandleDataChange")
  //   // values.map((item) => {
  //   //   item.innernumber = Number(item.innernumber)
  //   // })
  //   if (!options.name) {
  //     setData(values);
  //   } else {
  //     const _data = await handleProjectChange(values, options);
  //     updateData([..._data]);
  //   }
  // };

  const formatSubmitData = (data, startAt) => {
    // const date = getDateWithHms(day === DayEnum.today ? '' : dayjs().subtract(1, 'day'));
    console.log(data,'datadatadata')
    return data.map((item, key) => {
      if (changeDay) {
        delete item.uuid
      }
      return {
        ...initFetchData[key],
        location: '',
        log_category: "成果",
        major_name: item.major_name ? item.major_name.data.data : null,
        title: item.title.data,
        work_category: item.work_category ? item.work_category.data.data : null,
        node_phase: item.node_phase ? item.node_phase.data.data : null,
        projectrole: item.projectrole ? item.projectrole.data.data : null,
        taskid: item.taskid ? Number(item.taskid.data.data) : null,
        innernumber: item.innernumber ? Number(item.innernumber.data.data || 0) : null,
        // outernumber: 0,
        create_at: initFetchData[key]?.create_at_preview || null,
        startAt: startAt,
        endAt: startAt,
      };
    });
  };

  const postSubmit = async (group_id = 0) => {
    // const startAt = await getNetWorkTime(day, false, true);
    // const startAtList = await getNetWorkTime(day, false, false);
    // const timePeriod = await getNetWorkTime(day, true);
    const allDate = await getAllNetWorkTime(day)
    const startAt = allDate.netWorkSecond;
    const startAtList = allDate.netWorkaDate;
    const timePeriod = allDate.netWorkChinaDate;

    setDate(allDate.netWorkaDate)

    const postList = formatSubmitData(data, startAt)
    postList.length && postList.map((item) => {
      item.taskid = Number(item.taskid)
      if (!item.outernumber) {
        delete item.outernumber
      }
    })

    const submitData = {
      // create_at: startAtList,
      group_id,
      is_today: day,
      list: postList,
      startAt: startAtList,
      endAt: startAtList,
      // time_period: startAtList,
      type: '日报',
    };
    try {
      setSubmitLoading(true);
      console.log(submitData, "submitDatasubmitData", data, startAt, timePeriod)
      const res = await postListData(submitData);
      message.success(res.msg);
    } catch {
      //
    } finally {
      setSubmitLoading(false);
    }
  };

  const submit = async () => {
    const allDate = await getAllNetWorkTime(day)

    if (allDate.netWorkaDate === date) {
      changeDay = false
    } else {
      changeDay = true
    }

    const startAt = allDate.netWorkSecond;

    const postList = formatSubmitData(data, startAt)

    // const fetcthData = postList.map((item, key) => {
    //   return mergeObject(initFetchData[key], item)
    // })

    // initFetchData = fetcthData
    const fetcthData = postList;

    if (
      !validateData(fetcthData, () => {
        if (!fetcthData?.length) {
          message.error('请填写日报');
          return false;
        }
        if (totalHours <= 0) {
          message.error('当前总工时不能小于等于0小时，请修改');
          return false;
        }
        if (totalHours > 24) {
          message.error('当前总工时超出24小时，请修改');
          return false;
        }
        return true;
      })
    ) {
      console.log("验证失败")
      setCollapse(false)
      return;
    }
    const { group_id, name } = getUrlSearchParams(['group_id', 'name']);
    if (group_id) {
      if (localStorage.getItem('notShowModal') === '1') {
        postSubmit(Number(group_id));
        return;
      }
      Modal.confirm({
        title: '您确定提交日报吗？',
        content: (
          <>
            <p>
              <Checkbox
                onChange={(e) => {
                  syncGroupRef.current = e.target.checked;
                }}
              >
                同步至群聊：{name}
              </Checkbox>
            </p>
            <p>
              <Checkbox
                onChange={(e) => {
                  notShowModalRef.current = e.target.checked;
                }}
              >
                下回不再提示
              </Checkbox>
            </p>
          </>
        ),
        onOk() {
          if (notShowModalRef.current) {
            localStorage.setItem('notShowModal', '1');
          }

          if (syncGroupRef.current) {
            postSubmit(Number(group_id));
          } else {
            postSubmit();
          }
        },
      });
    } else {
      // const currentTime = await getNetWorkTime();
      // 网络时间和填报时间是否一致
      // if (day === DayEnum.today && currentTime !== date) {
      if (allDate.netWorkaDate !== date) {
        Modal.confirm({
          content: `您确定提交${allDate.netWorkaDate}的日报吗？`,
          onOk() {
            postSubmit();
          },
        });
      } else {
        postSubmit();
      }
    }
    setDate(allDate.netWorkaDate)
  };

  useEffect(() => {
    getNetWorkTime(day).then((val) => {
      setDate(val);
    });
    setLoading(true);
    getInitData(day).then(async (_data) => {
      initFetchData = _data
      _data = await setSelectOptionsByData(_data);
      console.log(_data, '_data_data')
      // 这个替换已经是错的了
      // _data.map((item) => {
      //   if (!item.work_category) {
      //     item.work_category = "直接"
      //   }
      // })
      updateData(_data);
      setLoading(false);
    });
  }, [day]);
  const tableUpdateCallback = async (cell, newValue, cilumnsData, currentKey) => {
    console.log(cell, newValue, cilumnsData, currentKey, 'tableUpdateCallbacktableUpdateCallback')
    if (currentKey === 'taskid' && newValue.data) {
      const taskId = newValue.data.data;
      const { moduleOptions, phaseOptions, categoryOptions, roleOptions } =
        await getOptionsByTaskName(Number(taskId));
      const optionMap = {
        module: moduleOptions,
        node_phase: phaseOptions,
        major_name: categoryOptions,
        projectrole: roleOptions,
      }
      const keysArray = Object.keys(cilumnsData)
      keysArray.map((item) => {
        if (optionMap[item] && cilumnsData[item]) {
          const paramsData = optionMap[item][0] ? optionMap[item][0].value : ''
          cilumnsData[item].data.allowedValues = optionMap[item]
          cilumnsData[item].data.data = paramsData || ''
          cilumnsData[item].data.displayData = paramsData || ''
          cilumnsData[item].copyData = paramsData || ''
        }
      })
    }

    setData(data.concat([]))
  }

  console.log(columns, "columnscolumnscolumns", changeDay, date)

  return (
    <div
      className="day"
      onClick={() => {
        if (tableRef.current) {
          tableRef.current.concealMenu();
        }
      }}
    >
      <div className="top">
        <div className="date-wrapper">
          <span className="title">日报</span>
          <span className="date">{date ? date + getDay(date) : ''}</span>
          {day === DayEnum.yesterday && <span className="yesterday-symbol">补</span>}
        </div>
        <div className="work-long">
          {totalHours <= 24 ? (
            <span>
              当前总工时<span className="highlight">{totalHours.toFixed(1)}</span>小时
            </span>
          ) : (
            <span className="red">当前总工时超出24小时</span>
          )}
        </div>
      </div>
      <div className="buttons">
        <div className="left">
          {day === DayEnum.today ? (
            <>
              <Button onClick={getYesterdayData}>昨日补填</Button>
              <Button onClick={copyYestdayData}>复制昨日</Button>
            </>
          ) : (
            <Button onClick={returnToday}>返回今日</Button>
          )}
          {subscribeStatus === 0 ? (
            <Button type="primary" onClick={subscribe}>
              订阅
            </Button>
          ) : (
            <Button onClick={unsubscribe}>已订阅</Button>
          )}
          <Button type="primary" onClick={() => {
            window.location.href = `${process.env.REACT_APP_PRESSPOINT}?origan=${window.location.href}`;
          }}>点一点</Button>
        </div>
        <div className="right">
          <Button onClick={() => setCollapse(!collapse)}>{collapse ? '展开' : '收起'}</Button>
          <Button type="primary" onClick={addRow}>
            新增
          </Button>

          <Button onClick={copyRow} disabled={selectRows.length === 0}>
            复制
          </Button>
          <Button onClick={deleteRow} disabled={selectRows.length === 0}>
            删除
          </Button>
        </div>
      </div>
      {loading ? (
        <Skeleton active />
      ) : (
        <TablePage
          ref={tableRef}
          tableData={data}
          columnsTable={columns}
          setTableData={setData}
          setSelectRows={setSelectRows}
          tableUpdateCallback={tableUpdateCallback}
        />
      )}
      <Button loading={submitLoading} type="primary" className="submit" onClick={submit}>
        提交
      </Button>
    </div>
  );
};

export default Day;
