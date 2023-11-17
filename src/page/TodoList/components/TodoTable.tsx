import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Input, Select, Pagination, message } from 'antd';
import { CheckOutlined } from '@ant-design/icons';
import InfiniteScroll from 'react-infinite-scroller';
import {
  getCurrentTab,
  getCurrentMenu,
  getGlobalLoading,
  changeGlobalLoading,
} from 'src/features/global/globalSlice';
import { STATUS_MAP } from '../constants';
import { getTodoList, getTypeList, getStatusList } from 'src/API/todoList';
import styles from './TodoTable.less';

import arrow_down from 'src/assets/icons/arrow_down.png';
import arrow_left from 'src/assets/icons/arrow_left.png';
import selected_icon from 'src/assets/icons/selected.png';
import search_icon from 'src/assets/icons/search.png';
import search_icon02 from 'src/assets/icons/search02.png';
import jump_icon from 'src/assets/icons/jump.png';
import jump_icon02 from 'src/assets/icons/jump02.png';
import empty_img from 'src/assets/image/none.png';
import classNames from 'classnames';

const { Option } = Select;
const { Search } = Input;

interface IProps {
  isMobile: boolean;
  updatePageInfo: (menu_id: string, total: number) => void;
}

const TodoTable = ({ isMobile, updatePageInfo }: IProps) => {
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
  const [hasMore, setHasMore] = useState(true);

  const [typeModalVisible, setTypeModalVisible] = useState(false);
  const [statusModalVisible, setStatusModalVisible] = useState(false);
  const [searchModalVisible, setSearchModalVisible] = useState(false);
  const [searchResult, setSearchResult] = useState([]);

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
    const typeRes = await getTypeList(currentMenu.key, currentTab);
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
      setHasMore(res.data.res.length === pageSize);
      updatePageInfo(params.menu_id, res.data.index.total);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(changeGlobalLoading(false));
    }
  };

  const loadMore = async (page: number) => {
    if (!hasMore) {
      return;
    }
    const params = {
      is_completed: currentTab,
      menu_id: currentMenu.key,
      type,
      status,
      name: keyword,
      page: page + 1,
      num: pageSize,
    };
    try {
      const res: any = await getTodoList(params);
      setList(list.concat(res.data.res));
      setPageInfo(res.data.index);
      setHasMore(res.data.res.length === pageSize);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(changeGlobalLoading(false));
    }
  };

  const selectTypeOptions = (value: string) => {
    setType(value);
    setTypeModalVisible(false);
  };

  const selectStatusOptions = (value: string) => {
    setStatus(value);
    setStatusModalVisible(false);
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
    if (isMobile) {
      return (
        <div className={styles.headerMobile}>
          <div className={styles.title}>
            <h1>{currentMenu.label}</h1>
            <Button
              type="primary"
              ghost
              icon={
                <img
                  src={currentMenu.key === '1' ? jump_icon : jump_icon02}
                  width={16}
                  height={16}
                  alt="jump"
                />
              }
              disabled={currentMenu.key !== '1'}
              onClick={handleClickTodoBtn}
            >
              去处理
            </Button>
          </div>
          <ul>
            <li onClick={() => setTypeModalVisible(true)}>
              <label>类型</label>
              <span>{type}</span>
              <img src={arrow_down} className={typeModalVisible ? styles.open : null} />
            </li>
            <li onClick={() => setStatusModalVisible(true)}>
              <label>状态</label>
              <span>{status}</span>
              <img src={arrow_down} className={statusModalVisible ? styles.open : null} />
            </li>
            <li>
              <Button type="link" onClick={() => setSearchModalVisible(true)}>
                <img src={search_icon02} />
                <span>查询</span>
              </Button>
            </li>
          </ul>
          {/* <div className={styles.searchWrapper}>
            <img src={arrow_left} />
            <Search placeholder="" onChange={onChangeKeyword} enterButton="搜索" />
          </div> */}
        </div>
      );
    }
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
              {typeOptions.map((item, index) => {
                return (
                  <Option
                    value={item.value}
                    label={item.label}
                    key={`${item.value}_${index}`}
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
              {statusOptions.map((item, index) => {
                return (
                  <Option value={item.value} label={item.label} key={`${item.value}_${index}`}>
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
        return <div></div>;
      }
      return (
        <div className={classNames(styles.empty, { [styles.mobile]: isMobile })}>
          <img src={empty_img} alt="empty" />
          <span>暂无待办</span>
        </div>
      );
    }
    return (
      <div className={classNames(styles.table, { [styles.mobile]: isMobile })}>
        {list.map((item, index) => (
          <div key={`${item.id}_${index}`} className={styles.item} onClick={handleClickItem(item)}>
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
    if (isMobile || !list.length) {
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

  const renderTypeOptionsModal = () => {
    return (
      <div
        className={classNames(styles.optionsModal, styles.typeOptionsModal, {
          [styles.visible]: typeModalVisible,
        })}
      >
        <div
          className={styles.statusBar}
          onClick={() => {
            setTypeModalVisible(false);
          }}
        ></div>
        <div className={styles.wrapper}>
          <ul>
            {typeOptions.map((item, index) => (
              <li
                key={`${item.value}_${index}`}
                className={item.value === type ? styles.active : null}
                onClick={() => selectTypeOptions(item.value)}
              >
                <span className={styles.label}>{item.label}</span>
                <img src={selected_icon} />
              </li>
            ))}
          </ul>
          <div
            className={styles.bg}
            onClick={() => {
              setTypeModalVisible(false);
            }}
          ></div>
        </div>
      </div>
    );
  };

  const renderStatusOptionsModal = () => {
    return (
      <div
        className={classNames(styles.optionsModal, styles.statusOptionsModal, {
          [styles.visible]: statusModalVisible,
        })}
      >
        <div
          className={styles.statusBar}
          onClick={() => {
            setStatusModalVisible(false);
          }}
        ></div>
        <div className={styles.wrapper}>
          <ul>
            {statusOptions.map((item, index) => (
              <li
                key={`${item.value}_${index}`}
                className={item.value === type ? styles.active : null}
                onClick={() => selectStatusOptions(item.value)}
              >
                <span className={styles.label}>{item.label}</span>
                <img src={selected_icon} />
              </li>
            ))}
          </ul>
          <div
            className={styles.bg}
            onClick={() => {
              setStatusModalVisible(false);
            }}
          ></div>
        </div>
      </div>
    );
  };

  const renderSearchModal = () => {
    return (
      <div className={classNames(styles.searchModal, {[styles.visible]: searchModalVisible})}>
        <div
          className={styles.statusBar}
        ></div>
        <div className={styles.inputWrapper}>
          <div className={styles.close} onClick={() => setSearchModalVisible(false)}>
            <img src={arrow_left} />
          </div>
          <Search
            placeholder="在系统中搜索"
            allowClear
            enterButton="搜索"
            size="large"
            onChange={onChangeKeyword}
            onSearch={queryTodoList}
          />
        </div>
        <div className={styles.list}>
          <InfiniteScroll
            className={styles.scrollList}
            pageStart={0}
            initialLoad={false}
            useWindow={false}
            loadMore={loadMore}
            hasMore={hasMore}
          >
            {renderTable()}
          </InfiniteScroll>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      {renderHeader()}
      <div className={styles.content}>
        {isMobile ? (
        <InfiniteScroll
          className={styles.scrollList}
          pageStart={0}
          initialLoad={false}
          useWindow={false}
          loadMore={loadMore}
          hasMore={hasMore}
        >
          {renderTable()}
        </InfiniteScroll>
      ) : (
        renderTable()
      )}
      </div>
      {renderFooter()}
      {renderTypeOptionsModal()}
      {renderStatusOptionsModal()}
      {renderSearchModal()}
    </div>
  );
};

export default TodoTable;
