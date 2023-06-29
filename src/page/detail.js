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
import { getTitleList } from '../API/api';
import { getColumns, DayEnum } from '../utils/data';

const Detail = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const {
    type,
    startAt: start,
    endAt: end,
    date,
  } = getUrlSearchParams(['type', 'startAt', 'endAt', 'date']);
  const columns = getColumns(type === 'week')
    .map((column) => ({
      ...column,
      disabled: true,
    }))
    .filter((item) => item.key !== 'checkbox');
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

  useEffect(() => {
    getInitData();
  }, []);

  return (
    <div className="detail" style={{ padding: '10px' }}>
      {loading ? <Skeleton /> : <Table data={data} columns={columns} />}
    </div>
  );
};

export default Detail;
