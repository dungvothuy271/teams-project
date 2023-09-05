import React, { useEffect, useState } from 'react';
import { Skeleton } from 'antd';
import dayjs from 'dayjs';
import Table from '../components/TableComponent';
import {
  getCreateAt,
  getRangeDayOfWeek,
  getUrlSearchParams,
  formatTableSelectData,
  formatDate,
} from '../utils';
import { getTitleList, getMessageUUid } from '../API/api';
import { getColumns, DayEnum } from '../utils/data';

const filterArray = ['module', 'if_same', 'outernumber', 'location']
const filterWeekArray = ['if_same']

const Detail = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [columns, setColumns] = useState([])

  const {
    type,
    startAt: start,
    endAt: end,
    date,
    uuid,
  } = getUrlSearchParams(['type', 'startAt', 'endAt', 'date', 'uuid']);
  // const columns = getColumns(type === 'week')
  //   .map((column) => ({
  //     ...column,
  //     disabled: true,
  //   }))
  //   .filter((item) => item.key !== 'checkbox');
  const getDayParams = () => {
    let startAt = '';
    let endAt = '';
    if (!date) {
      startAt = getCreateAt(DayEnum.today);
      endAt = startAt;
    } else {
      startAt = date;
      endAt = date;
    }
    return {
      type: '日报',
      startAt,
      endAt,
    };
  };

  const getWeekParams = () => {
    let startAt = '';
    let endAt = '';
    if (start && end) {
      startAt = start;
      endAt = end;
    } else {
      const dateRange = getRangeDayOfWeek(dayjs().format('YYYY-MM-DD'));
      startAt = dateRange[0];
      endAt = dateRange[1];
    }

    return {
      type: '周报',
      startAt,
      endAt,
    };
  };
  // 获取表格默认数据
  const getInitData = async () => {
    let params = {};
    // 日报
    if (type === 'day') {
      params = getDayParams();
    } else if (type === 'week') {
      params = getWeekParams();
    } else {
      throw new Error('请传入正确的type类型');
    }
    try {
      setLoading(true);
      const res = await getTitleList(params);
      if (res.code) {
        return
      }
      let filterClumns
      if (type === 'day') {
        filterClumns = res.data.columns.filter((item) => !filterArray.includes(item.dataIndex))
      } else {
        filterClumns = res.data.columns.filter((item) => !filterWeekArray.includes(item.dataIndex))
      }
      setColumns(
        filterClumns.map((column) => ({
          ...column,
          disabled: true,
        }))
        .filter((item) => item.key !== 'checkbox')
      )
      let resData = res.data.sourceData;
      resData = formatTableSelectData(resData);
      resData = resData.map((item) => ({
        ...item,
        if_same: item.if_same === 0 ? '不一致' : '一致',
        create_at: formatDate(item.create_at),
      }));
      setData(resData);
    } finally {
      setLoading(false);
    }
  };

  const getInituuidData = async () => {
    // let params = {};
    // // 日报
    // if (type === 'day') {
    //   params = getDayParams();
    // } else if (type === 'week') {
    //   params = getWeekParams();
    // } else {
    //   throw new Error('请传入正确的type类型');
    // }
    try {
      setLoading(true);
      const res = await getMessageUUid({ uuid });
      if (res.code !== 0) {
        return
      }
      let filterClumns
      if (type === 'day') {
        filterClumns = res.data.columns.filter((item) => !filterArray.includes(item.dataIndex))
      } else {
        filterClumns = res.data.columns.filter((item) => !filterWeekArray.includes(item.dataIndex))
      }
      setColumns(
        filterClumns.map((column) => ({
          ...column,
          disabled: true,
        }))
        .filter((item) => item.key !== 'checkbox')
      )
      let resData = res.data.sourceData;
      resData = formatTableSelectData(resData);
      resData = resData.map((item) => ({
        ...item,
        if_same: item.if_same === 0 ? '不一致' : '一致',
        create_at: formatDate(item.create_at),
      }));
      console.log(resData, "resDataresData")
      setData(resData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (uuid) {
      getInituuidData();
    } else {
      getInitData()
    }

  }, []);

  return (
    <div className="detail" style={{ padding: '10px' }}>
      {loading ? <Skeleton /> : <Table data={data} columns={columns} />}
    </div>
  );
};

export default Detail;
