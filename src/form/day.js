// import {
//   DataSheetGrid,
//   checkboxColumn,
//   textColumn,
//   keyColumn,
//   createAddRowsComponent,
// } from 'react-datasheet-grid';
import { useState, useEffect } from 'react';
import { Button, Modal, Popconfirm, message } from 'antd';
import './public.css';
// import Select from 'react-select';
import { getSubWorKlog, subWorKlog, delSubWorKlog } from '../API/api';
import Table from '../components/table/table';

const Day = () => {
  const [day, setDay] = useState(1);
  const [subscribeStatus, setSubscribeStatus] = useState(false);
  const t = new Date();
  const day2ms = (d) => d * 86400000;
  const day2string = (d) => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  const [today, setToday] = useState(day2string(t));
  const [data, setData] = useState([
    {
      active: true,
      plan: 'Elon',
      lastName: 'Musk',
      content: '',
      innernumber: 8,
      if_same: true,
      outernumber: 1,
      location: '成都',
      create_at: today,
    },
  ]);
  const columnsBody = {
    type: '日报',
    startAt: today,
    endAt: today,
  };
  useEffect(() => {}, []);

  const upData = (sonData) => {
    setData(sonData);
  };
  const yesterday = () => {
    Modal.confirm({
      content: '您确定进行昨日补填吗？？',
      onOk() {
        setDay(0);
        setToday(day2string(new Date(t - day2ms(1))));
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  };
  const returnToday = () => {
    setDay(1);
    setToday(day2string(t));
  };
  const copyYestday = () => {
    Modal.confirm({
      content: '您确定进行昨日补填吗？',
      onOk() {
        console.log('OK');
        // setDay(0);
        // setToday(day2string(new Date(t - day2ms(1))));
      },
      onCancel() {
        console.log('Cancel');
      },
    });
  };

  // 获取订阅状态
  const getSubscribeStatus = async () => {
    const res = await getSubWorKlog();
    // setSubscribeStatus()
    console.log(res, 'subscribe');
  };

  const subscribe = async () => {
    await subWorKlog();
    message.success('订阅成功');
    getSubscribeStatus();
  };

  const unsubscribe = async () => {
    Modal.confirm({
      title: '温馨提示',
      content: '确定取消订阅？',
      async onOk() {
        await delSubWorKlog();
        message.success('已取消订阅');
        getSubscribeStatus();
      },
    });
  };

  useEffect(() => {
    getSubscribeStatus();
  }, []);

  return (
    <div className="day">
      <h3>
        日报
        <span>{today}</span>
      </h3>
      <div className="left">
        {day ? (
          <div className="left">
            <Button onClick={yesterday}>昨日补填</Button>
            <Button onClick={copyYestday}>复制昨日</Button>
          </div>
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
      </div>

      <Table
        columns={columnsBody}
        data={data}
        projectName={{ beginAt: today, endAt: today }}
        onChange={upData.bind(this)}
      />
    </div>
  );
};

export default Day;
