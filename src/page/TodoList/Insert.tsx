import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TodoTable from './components/TodoTable';
import { useDispatch, useSelector } from 'react-redux';
import { useMobile } from '.';
import {
  changeCurrentMenu,
  changeCurrentTab,
  getCurrentMenu,
  getCurrentTab,
} from 'src/features/global/globalSlice';
import styles from './index.less';
import { ConfigProvider, Spin, Tabs } from 'antd';
import { getToDoListNum } from 'src/API/todoList';
import classNames from 'classnames';

function TodoListInsert() {
  const { isMobile } = useMobile();
  const params = useParams();
  const dispatch = useDispatch();
  const [num, setNum] = useState<number>(0);
  const getNum = async () => {
    try {
      const res = await getToDoListNum(params.name);
      setNum(res?.data?.todo_num || 0);
    } catch {}
  };

  const changeTab = (key: string) => {
    dispatch(changeCurrentMenu({ id: `${params.name}_${key}`, key: params.name }));
    dispatch(changeCurrentTab(key));
  };

  useEffect(() => {
    changeTab('1');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentTab = useSelector(getCurrentTab);
  const currentMenu = useSelector(getCurrentMenu);

  useEffect(() => {
    if (currentTab === '1') getNum();
  }, [currentTab]);
  if (!currentMenu.id || !currentTab) return <Spin spinning></Spin>;

  return (
    <div className={classNames(styles['insert'], isMobile && styles['insert-mobile'])}>
      <div className={styles['insert-tabs']}>
        <ConfigProvider
          theme={{
            components: {
              Tabs: {
                horizontalItemPadding: '10px 0',
                horizontalItemGutter: 32,
                itemColor: '#595959',
                colorBorderSecondary: '#E5E5E5',
                horizontalMargin: '0',
                colorPrimary: '#007AEB',
                fontSize: 14,
                lineHeight: 20 / 14,
              },
            },
          }}
        >
          <Tabs
            items={[
              { label: `待办${num ? `(${num})` : ''}`, key: '1' },
              { label: '已办', key: '2' },
            ]}
            onChange={(key) => {
              console.log(key);
              changeTab(String(key));
            }}
          ></Tabs>
        </ConfigProvider>
      </div>
      <div className={styles['insert-content']}>
        <TodoTable isMobile={isMobile} isInsert></TodoTable>
      </div>
    </div>
  );
}

export default TodoListInsert;
