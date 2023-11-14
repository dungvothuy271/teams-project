import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Input, Select, Pagination, message } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import { useDebounce } from 'src/utils/index';
import {
  getCurrentTab,
  getCurrentMenu,
  getGlobalLoading,
  changeGlobalLoading,
} from 'src/features/global/globalSlice';
import { STATUS_MAP } from '../constants';
import { getTodoList, getTypeList, getStatusList } from 'src/API/todoList';
import styles from './TodoTable.less';

import search_icon from 'src/assets/icons/search.png';
import jump_icon from 'src/assets/icons/jump.png';
import empty_img from 'src/assets/image/none.png';

const { Option } = Select;

const TodoTable: React.FC = () => {
  const dispatch = useDispatch();

  const currentTab = useSelector(getCurrentTab);
  const currentMenu = useSelector(getCurrentMenu);
  const globalLoading = useSelector(getGlobalLoading);

  let timer;

  const [type, setType] = useState('全部');
  const [typeOptions, setTypeOptions] = useState([]);
  const [status, setStatus] = useState('全部');
  const [statusOptions, setStatusOptions] = useState([]);
  const [keyword, setKeyword] = useState('');
  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [list, setList] = useState([]);
  const [pageInfo, setPageInfo] = useState({ total: 0, page: 1, num: 10 });

  // useEffect(() => {
  //   setStatus('全部');
  //   setPageNum(1);
  // }, [currentTab]);

  useEffect(() => {
    dispatch(changeGlobalLoading(true));
    initData();
  }, [currentMenu]);

  useEffect(() => {
    dispatch(changeGlobalLoading(true));
    queryTodoList();
  }, [currentMenu, type, status, keyword, pageNum, pageSize]);

  const initData = async () => {
    const typeRes = await getTypeList(currentMenu.key);
    const statusRes = await getStatusList(currentMenu.key);
    setKeyword('');
    setPageNum(1);
    setType('全部');
    setStatus('全部');
    setTypeOptions(typeRes.data.map((item) => ({ label: item, value: item })));
    setStatusOptions(statusRes.data.map((item) => ({ label: item, value: item })));
  };

  const queryTodoList = async () => {
    const params = {
      is_completed: currentTab,
      menu_id: currentMenu.key,
      type,
      status,
      name: keyword,
      page: pageNum,
      num: pageSize,
    };
    try {
      const res: any = await getTodoList(params);
      setList(res.data.res);
      setPageInfo(res.data.index);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(changeGlobalLoading(false));
    }
  };

  const onChangeKeyword = (e) => {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      setKeyword(e.target.value);
    }, 1000);
  };

  const handleClickItem = useCallback(
    (item: any) => () => {
      window.open(currentMenu.link);
    },
    [],
  );

  const handleClickTodoBtn = () => {
    window.open(currentMenu.link);
  };

  const onChangePage = (pageNumber: number, pageSize: number) => {
    setPageNum(pageNumber);
    setPageSize(pageSize);
  };

  const renderHeader = () => {
    return (
      <div className={styles.header}>
        <h1>{currentMenu.label}</h1>
        <ul className={styles.params}>
          <li>
            <label>类型</label>
            <Select
              showSearch
              value={type}
              style={{ width: 120 }}
              bordered={false}
              popupMatchSelectWidth={false}
              optionLabelProp="label"
              popupClassName={styles.customSelect}
              onChange={setType}
            >
              {typeOptions.map((item) => {
                return (
                  <Option
                    value={item.value}
                    label={item.label}
                    key={item.value}
                    className={styles.item}
                  >
                    <span>{item.label}</span>
                    {item.value === type && <CheckOutlined style={{ color: '#007AEB' }} />}
                  </Option>
                );
              })}
            </Select>
          </li>
          <li>
            <label>状态</label>
            <Select
              showSearch
              value={status}
              style={{ width: 120 }}
              bordered={false}
              popupMatchSelectWidth={false}
              optionLabelProp="label"
              popupClassName={styles.customSelect}
              onChange={setStatus}
            >
              {statusOptions.map((item) => {
                return (
                  <Option value={item.value} label={item.label} key={item.value}>
                    <span>{item.label}</span>
                    {item.value === type && <CheckOutlined style={{ color: '#007AEB' }} />}
                  </Option>
                );
              })}
            </Select>
          </li>
          <li>
            <Input
              style={{ width: 208 }}
              prefix={<img src={search_icon} width={16} height={16} alt="search" />}
              placeholder="搜索"
              onChange={onChangeKeyword}
            />
          </li>
          {currentMenu.key === '1' && (
            <li>
              <Button
                type="primary"
                ghost
                icon={<img src={jump_icon} width={16} height={16} alt="jump" />}
                onClick={handleClickTodoBtn}
              >
                去处理
              </Button>
            </li>
          )}
        </ul>
      </div>
    );
  };

  const renderTable = () => {
    if (!list.length) {
      if (globalLoading) {
        return null;
      }
      return (
        <div className={styles.empty}>
          <img src={empty_img} alt="empty" />
          <span>暂无待办</span>
        </div>
      );
    }
    return (
      <div className={styles.table}>
        {list.map((item) => (
          <div key={item.id} className={styles.item} onClick={handleClickItem(item)}>
            <p className={styles.title}>{item.mEMO}</p>
            <p>
              <span
                className={styles.status}
                style={{
                  color: STATUS_MAP[item.bOESTATUS]?.color || '#595959',
                  background: STATUS_MAP[item.bOESTATUS]?.bgColor || '#E5E5E5',
                }}
              >
                {item.bOESTATUS}
              </span>
              <span className={styles.type}>{item.bOETYPENAME}</span>
              <span className={styles.date}>{item.date}</span>
              <span className={styles.owner}>发起人: {item.bOEEMPLOYEENAME}</span>
            </p>
          </div>
        ))}
      </div>
    );
  };

  const renderFooter = () => {
    if (!list.length) {
      return null;
    }
    return (
      <div className={styles.footer}>
        <Pagination
          showTotal={() => `共${pageInfo.total}项`}
          showSizeChanger
          showQuickJumper
          current={pageNum}
          total={pageInfo.total}
          onChange={onChangePage}
        />
      </div>
    );
  };

  return (
    <div className={styles.home}>
      {renderHeader()}
      {renderTable()}
      {renderFooter()}
    </div>
  );
};

export default TodoTable;
