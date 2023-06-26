import { useEffect, useState, useCallback } from 'react';
import { message, Modal } from 'antd';
import { getSubWorKlog, subWorKlog, delSubWorKlog } from '../API/api';

const useSubscribe = () => {
  const [subscribeStatus, setSubscribeStatus] = useState(false);

  // 获取订阅状态
  const getSubscribeStatus = useCallback(async () => {
    const res = await getSubWorKlog();
    setSubscribeStatus(res.data.isSubscribe);
  }, []);

  const subscribe = useCallback(async () => {
    await subWorKlog();
    message.success('订阅成功');
    getSubscribeStatus();
  }, []);

  const unsubscribe = useCallback(async () => {
    Modal.confirm({
      title: '温馨提示',
      content: '确定取消订阅？',
      async onOk() {
        await delSubWorKlog();
        message.success('已取消订阅');
        getSubscribeStatus();
      },
    });
  }, []);

  useEffect(() => {
    getSubscribeStatus();
  }, []);

  return {
    subscribeStatus,
    subscribe,
    unsubscribe,
  };
};

export default useSubscribe;
