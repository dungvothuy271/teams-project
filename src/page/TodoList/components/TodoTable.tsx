import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Select, Pagination, message } from 'antd';
import { get } from 'src/utils/http';
import { useDebounce } from 'src/utils/index';
import { getCurrentTab, getCurrentMenu } from 'src/features/global/globalSlice';
import { TYPE_OPTIONS, STATUS_OPTIONS_1, STATUS_OPTIONS_2, STATUS_MAP } from '../constants';
import styles from './TodoTable.less';

import search_icon from 'src/assets/icons/search.png';
import jump_icon from 'src/assets/icons/jump.png';

import { mockList } from '../mock';

const TodoTable: React.FC = () => {
  useEffect(() => {}, []);

  const currentTab = useSelector(getCurrentTab);
  const currentMenu = useSelector(getCurrentMenu);

  const [loading, setLoading] = useState(true);
  const [type, setType] = useState(0);
  const [status, setStatus] = useState(0);
  const [keyword, setKeyword] = useState('');
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [list, setList] = useState(mockList);
  const [pageInfo, setPageInfo] = useState({ total: 0, page: 1, num: 10 });

  useEffect(() => {
    setStatus(0);
  }, [currentTab]);

  useEffect(() => {
    queryTodoList();
  }, [currentTab, currentMenu]);

  const queryTodoList = async () => {
    const params = {
      is_completed: currentTab,
      menu_id: currentMenu.key,
      type,
      status,
      page: pageNum,
      num: pageSize,
    };
    const res: any = await get('/todoList/search/list', params);
    console.log(res);
    // setList(res.data.res);
    // setPageInfo(res.data.index);
  };

  const renderHeader = () => {
    return (
      <div className={styles.header}>
        <h1>{currentMenu.label}</h1>
        <ul className={styles.params}>
          <li>
            <label>类型</label>
            <Select
              value={type}
              style={{ width: 90 }}
              bordered={false}
              options={TYPE_OPTIONS}
              onChange={setType}
            />
          </li>
          <li>
            <label>状态</label>
            <Select
              value={status}
              style={{ width: 90 }}
              bordered={false}
              options={currentTab === '1' ? STATUS_OPTIONS_1 : STATUS_OPTIONS_2}
              onChange={setStatus}
            />
          </li>
          <li>
            <Input
              style={{ width: 208 }}
              prefix={<img src={search_icon} width={16} height={16} alt="search" />}
              placeholder="搜索"
              onChange={(e) => setKeyword(e.target.value)}
            />
          </li>
          <li>
            <Button
              type="primary"
              ghost
              icon={<img src={jump_icon} width={16} height={16} alt="jump" />}
            >
              去处理
            </Button>
          </li>
        </ul>
      </div>
    );
  };

  const handleClickItem = useCallback(
    (item: any) => () => {
      console.log(item);
    },
    [],
  );

  const renderTable = () => {
    return (
      <div className={styles.table}>
        {list.map((item) => (
          <div key={item.id} className={styles.item} onClick={handleClickItem(item)}>
            <p className={styles.title}>{item.title}</p>
            <p>
              <span
                className={styles.status}
                style={{
                  color: STATUS_MAP[item.status]?.color,
                  background: STATUS_MAP[item.status]?.bgColor,
                }}
              >
                {STATUS_MAP[item.status]?.label}
              </span>
              <span className={styles.type}>{item.type}</span>
              <span className={styles.date}>{item.date}</span>
              <span className={styles.owner}>{item.owner}</span>
            </p>
          </div>
        ))}
      </div>
    );
  };

  const onChangePage = (pageNumber: number) => {
    console.log('Page: ', pageNumber);
  };

  const showTotal = (total: number) => `共${pageInfo.total}项`;

  return (
    <div className={styles.home}>
      {renderHeader()}
      {renderTable()}
      <div className={styles.footer}>
        <Pagination
          showTotal={showTotal}
          showQuickJumper
          defaultCurrent={1}
          total={pageInfo.total}
          onChange={onChangePage}
        />
      </div>
    </div>
  );
};

export default TodoTable;
