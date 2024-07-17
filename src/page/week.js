import { useState, useEffect, useMemo, useRef } from 'react';
import { Skeleton, DatePicker, Button, Checkbox, Modal, message } from 'antd';
import dayjs from 'dayjs';
import './week.css';
import { getNetWorkTime, getTitleList, postListData, getAllNetWorkTime } from '../API/api';
import TablePage from '../components/CanvasTable/index';
import {
  DayEnum,
  getWeekColumns as getColumns,
  logCategoryOptions,
  ifSameOptions,
} from '../utils/data';
import {
  getRangeDayOfWeek,
  getUrlSearchParams,
  getDay,
  getIsCurrentWeek,
  getWeekOfMonth,
  isWithinWeek,
  formatTableSelectData,
  formatDate,
  getDateWithHms,
  validateData,
} from '../utils';
import { useRowData } from '../hooks';
import { transferTable } from '../utils/help';
import React from 'react';
let initOptions = null
let variableColumns = []



const Day = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const currentNetworkTime = useRef('');
  const [columns, setColumns] = useState([])
  const [selectRows, setSelectRows] = useState([])
  const tableRef = useRef();
  const checkedItems = useMemo(() => {
    return data.filter((item) => item.checkbox);
  }, [data]);
  const totalHours = useMemo(() => {
    return data.reduce((memo, item) => memo + Number(item.innernumber.data.data || 0), 0);
  }, [data]);
  const totalOuterNumber = useMemo(() => {
    return data.reduce((memo, item) => memo + Number(item.outernumber.data.data || 0), 0);
  }, [data]);
  const dateRange = useMemo(() => {
    return getRangeDayOfWeek(selectedDate, currentNetworkTime.current);
  }, [selectedDate]);
  const isCurrentWeek = useMemo(() => {
    return getIsCurrentWeek(selectedDate, currentNetworkTime.current);
  }, [selectedDate, currentNetworkTime.current]);
  const syncGroupRef = useRef(false);
  const notShowModalRef = useRef(false);
  const { getDefaultRowData, getOptionsByTaskName, getTaskIdByName, getDefaultOptionSum } =
    useRowData();
  useMemo(() => {
    console.log(initOptions, "initOptionsinitOptions")
    if (initOptions) {
      setColumns(getColumns(initOptions));
    }
  }, [initOptions]);

  useEffect(() => {
    getNetWorkTime().then((val) => {
      setSelectedDate(val);
      currentNetworkTime.current = val;
    });
  }, []);

  const updateData = (values) => {
    setData(values);
    setTimeout(() => {
      setData(values);
    }, 50);
  };

  const copyLastWeekData = () => {
    Modal.confirm({
      content: '确定将上周周报复制到下方？',
      async onOk() {
        const lastWeekDate = dayjs(currentNetworkTime.current)
          .startOf('week')
          .subtract(1, 'day')
          .format('YYYY-MM-DD');
        let lastWeekData = await getInitData(lastWeekDate, true);
        const create_at = await getNetWorkTime()
        lastWeekData = lastWeekData.map((item) => {
          delete item.startAt
          delete item.endAt
          return {
            ...item,
            create_at,
          };
        });
        const _data = await setSelectOptionsByData(lastWeekData);

        updateData(data.concat(_data));
      },
    });
  };

  // 获取表格默认数据
  const getInitData = async (date, isCopy = false) => {
    const [startAt, endAt] = getRangeDayOfWeek(date, currentNetworkTime.current);
    const res = await getTitleList({
      type: '周报',
      startAt,
      endAt,
    });
    let weekDefaultOption = res?.data?.columns || []
    initOptions = []
    initOptions = await getDefaultOptionSum(weekDefaultOption)
    variableColumns = getColumns(initOptions)

    const resData = res.data.sourceData;
    if (!isCopy) {
      resData.map((item) => {
        if (item.create_at) {
          item.create_at_preview = item.create_at
        }
      })
    }
    if (resData.length === 0) {
      if (isCopy || !isCurrentWeek) {
        return [];
      } else {
        const defaultRowData = await getDefaultRowData(DayEnum.today);
        return [{ ...defaultRowData }];
      }
    }
    return formatTableSelectData(resData).map((item) => {
      return {
        ...item,
        create_at: formatDate(item.create_at),
      };
    });
  };

  const addRow = async () => {
    let newRowData = await getDefaultRowData(DayEnum.today);

    // initFetchData.push(newRowData)
    const _data = await setSelectOptionsByData([newRowData]);
    updateData(data.concat(_data));

    // const _data = await setSelectOptionsByData(data.concat([newRowData]));
    // updateData(_data);
    // setTimeout(() => {
    //   document.querySelector('.dsg-container').scrollTop = 10000;
    // }, 100);
  };
  const deleteRow = () => {
    const uuids = data.filter((item, index) => item.uuid && selectRows.includes(index));
    Modal.confirm({
      content: uuids.length ? '已选内容包含日报，您确定要删除吗？' : '您确定要删除吗？',
      onOk() {
        // const selectedIndexs = data.reduce((memo, item, index) => {
        //   if (item.checkbox) {
        //     memo.push(index);
        //   }
        //   return memo;
        // }, []);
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
          const newCopyObj = { ...data[itemIndex] }
          newCopyObj.create_at_preview = null
          if (newCopyObj.create_at) {
            newCopyObj.create_at.copyData = createAt
            newCopyObj.create_at.data = createAt
            newCopyObj.create_at.displayData = createAt
          }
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

  const handleProjectChange = async (values, options) => {
    console.log(options, "namenamenamename--", values)
    const { moduleOptions, phaseOptions, categoryOptions, roleOptions } =
      await getOptionsByTaskName(options.name);
    let targetRowData = values[options.rowIndex];
    const defaultRowData = await getDefaultRowData(DayEnum.today, options.name);
    targetRowData = {
      ...targetRowData,
      ...defaultRowData,
      selectOptions: {
        ...targetRowData.selectOptions,
        module: moduleOptions,
        node_phase: phaseOptions,
        major_name: categoryOptions,
        projectrole: roleOptions,
      },
    };
    values[options.rowIndex] = targetRowData;

    return values;
  };

  const handleDataChange = async (values, options) => {
    console.log(values, options, "handleDataChangehandleDataChange")

    if (!options.name) {
      setData(values);
    } else {
      const _data = await handleProjectChange(values, options);
      updateData([..._data]);
    }
  };

  const formatSubmitData = (data) => {
    const date = getDateWithHms(currentNetworkTime.current);
    const endDay = dayjs(dateRange[1]).endOf('day');
    console.log(date, "datedatedatedatedate", data)
    return data.map((item) => {
      return {
        location: item.location.data,
        log_category: item.log_category.data.data,
        major_name: item.major_name.data.data,
        title: item.title.data,
        work_category: item.work_category.data.data,
        node_phase: item.node_phase.data.data,
        projectrole: item.projectrole.data.data,
        taskid: Number(item.taskid.data.data),
        innernumber: Number(item.innernumber.data.data || 0),
        outernumber: Number(item.outernumber.data.data || 0),
        module: item.module.data.data,
        create_at: item.create_at_preview || null,
        startAt: item.startAt || dayjs(dateRange[0]).format('YYYY-MM-DD HH:mm:ss'),
        endAt: item.endAt || endDay.format('YYYY-MM-DD HH:mm:ss'),
        category: item.category || '周报'
      };
    });
  };

  const postSubmit = async (group_id = 0) => {
    setSubmitLoading(true);
    // const createAt = await getNetWorkTime(DayEnum.today, false, true);
    // const timePeriod = await getNetWorkTime(DayEnum.today, true);
    const allDate = await getAllNetWorkTime(DayEnum.today)
    const createAt = allDate.netWorkSecond;
    const timePeriod = allDate.netWorkChinaDate;
    currentNetworkTime.current = allDate.netWorkaDate;

    // const endAt = dayjs().endOf('week').add(1, 'day').format('YYYY-MM-DD');
    const submitData = {
      // create_at: createAt,
      group_id,
      is_today: 1,
      list: formatSubmitData(data),
      startAt: dateRange[0],
      endAt: dateRange[1],
      // time_period: timePeriod,
      type: '周报',
    };
    try {
      const res = await postListData(submitData);
      message.success(res.msg);
    } catch {
      //
    } finally {
      setSubmitLoading(false);
    }
  };

  const submitModal = () => {
    const { group_id, name } = getUrlSearchParams(['group_id', 'name']);
    if (group_id) {
      if (localStorage.getItem('notShowModal') === '1') {
        postSubmit(Number(group_id));
        return;
      }
      Modal.confirm({
        title: '您确定提交周报吗？',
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
      postSubmit();
    }
  };

  const submit = async () => {
    if (
      !validateData(data, () => {
        if (!data?.length) {
          message.error('请填写周报');
          return false;
        }
        if (totalHours <= 0 || isNaN(totalHours)) {
          message.error('请输入正确工时并且当前总工时不能小于等于0小时，请修改');
          return false;
        }
        if (totalHours > 7 * 24 || totalOuterNumber > 7) {
          message.error('当前总工时超出7*24小时,总出差超出7天,请修改');
          return false;
        } else if (totalHours > 7 * 24) {
          message.error('当前总工时超出7*24小时，请修改');
          return false;
        } else if (totalOuterNumber > 7 || totalOuterNumber < 0 || isNaN(totalOuterNumber)) {
          message.error('请正确填写出差时间并且当前总出差不能超出7天，请修改');
          return false;
        }

        return true;
      })
    ) {
      return;
    }
    if (isCurrentWeek && isWithinWeek()) {
      Modal.confirm({
        title: `本周暂未结束（${getDay(dateRange[0])}~${getDay(dateRange[1])}），确定要现在填写本周周报吗？`,
        onOk() {
          submitModal();
        },
      });
    } else {
      submitModal();
    }
  };

  const handleWeekChange = (_dayjs) => {
    const d = dayjs(_dayjs).format('YYYY-MM-DD');
    setSelectedDate(d);
  };

  const customFormat = (value) => {
    const weekStr = getWeekOfMonth(value.format('YYYY-MM-DD'));
    return value.format(`YYYY年`) + `${weekStr}`;
  };

  const disabledDate = (current) => {
    const lastMonth = dayjs().subtract(2, 'M').endOf('month');

    return current <= lastMonth || current >= dayjs().endOf('week');
  };

  const setSelectOptionsByData = async (_data) => {
    // const projectOptions = await getProjectOptions();
    const newData = await Promise.all(
      _data.map(async (item) => {
        console.log(item.taskid, "namenamenamename", item)
        const { moduleOptions, phaseOptions, categoryOptions, roleOptions } =
          await getOptionsByTaskName(item.taskid);
          console.log(initOptions, "initOptionsinitOptionsinitOptions")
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
        singleItem.startAt = item.startAt
        singleItem.endAt = item.endAt
        singleItem.category = item.category
        singleItem.create_at_preview = item.create_at_preview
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

  useEffect(() => {
    if (selectedDate) {
      setLoading(true);
      getInitData(selectedDate).then(async (_data) => {
        console.log(selectedDate, "selectedDate", _data)
        _data = await setSelectOptionsByData(_data);
        // _data.map((item) => {
        //   if (!item.work_category) {
        //     item.work_category = "直接"
        //   }
        // })
        setLoading(false);
        updateData(_data);
      });
    }
  }, [selectedDate]);

  // 后面测试一下有没有更好的方案
  const datePickerDom = useMemo(() => {
    return <DatePicker
      allowClear={false}
      style={{ width: '200px', marginRight: '10px' }}
      value={dayjs(selectedDate)}
      picker="week"
      showToday
      disabledDate={disabledDate}
      onChange={handleWeekChange}
      format={() => customFormat(dayjs(selectedDate))}
      onOpenChange={(e) => {
        // setSelectedDate("")
        // getNetWorkTime(DayEnum.yesterday).then((val) => {
        //   setSelectedDate(val);
        //   currentNetworkTime.current = val;
        // });
        console.log(e, '132456')
        setShowPicker(e)
      }}
    />
  }, [showPicker, selectedDate])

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
  console.log(data, "datadatadatadatadatadata")
  return (
    <div className="week">
      <div className="top">
        <div className="date-wrapper">
          <span className="title">周报</span>
          <span className="date">
            {selectedDate
              ? `${dateRange[0]}（${getDay(dateRange[0])}）- ${dateRange[1]}（${getDay(
                dateRange[1],
              )}）`
              : ''}
          </span>
        </div>
        <div className="work-long">
          {totalHours <= 7 * 24 ? (
            <span>
              当前总工时<span className="highlight">{totalHours.toFixed(1)}</span>小时，
            </span>
          ) : (
            <span className="red"> 当前总工时超出7*24小时，</span>
          )}
          {totalOuterNumber <= 7 ? (
            <span>
              总出差
              <span className="highlight">{totalOuterNumber.toFixed(1)}</span>天
            </span>
          ) : (
            <span className="red">总出差超出7天！</span>
          )}
        </div>
      </div>
      <div className="buttons">
        <div className="left">
          <span className="picker-label">选择日期</span>
          {datePickerDom}
          {isCurrentWeek && <Button onClick={copyLastWeekData}>复制上周</Button>}
        </div>
        <div className="right">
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
        <Skeleton />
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
