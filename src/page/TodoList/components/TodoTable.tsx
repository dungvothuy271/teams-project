import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Row, Col, Button, Input, Select, Pagination, Form, message } from 'antd';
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
// import arrow_left from 'src/assets/icons/arrow_left.png';
import selected_icon from 'src/assets/icons/selected.png';
import search_icon from 'src/assets/icons/search.png';
import search_icon02 from 'src/assets/icons/search02.png';
import search_icon03 from 'src/assets/icons/search03.png';
import search_icon04 from 'src/assets/icons/search04.png';
import jump_icon from 'src/assets/icons/jump.png';
import jump_icon02 from 'src/assets/icons/jump02.png';
import close_icon from 'src/assets/icons/close.png';
import warning_icon from 'src/assets/icons/warning_icon.png';
import empty_img from 'src/assets/image/none.png';
import classNames from 'classnames';
import { getTokenUrl } from 'src/page/todoListH5';

const { Option } = Select;

interface IProps {
  isMobile: boolean;
  updatePageInfo?: (menu_id: string, total: number) => void;
  isInsert?: boolean;
}

const TodoTable = ({ isMobile, updatePageInfo, isInsert }: IProps) => {
  const dispatch = useDispatch();

  const token = localStorage.getItem('token');

  const currentTab = useSelector(getCurrentTab);
  const currentMenu = useSelector(getCurrentMenu);
  const globalLoading = useSelector(getGlobalLoading);

  const [messageApi, contextHolder] = message.useMessage();

  const [form] = Form.useForm();
  const inputRef = useRef(null);
  const contentRef = useRef(null);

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

  const [messageVisible, setMessageVisible] = useState(false);

  useEffect(() => {
    form.resetFields();
  }, [currentTab]);

  useEffect(() => {
    initData();
  }, [currentMenu.id]);

  useEffect(() => {
    queryTodoList();
  }, [currentMenu.id, type, status, keyword]);

  useEffect(() => {
    window.addEventListener('resize', handleWindowResize);
    return () => {
      window.removeEventListener('resize', handleWindowResize);
    };
  }, []);

  const handleWindowResize = () => {
    if (isMobile) {
      return;
    }
    setTypeModalVisible(false);
    setStatusModalVisible(false);
    setSearchModalVisible(false);
  };

  const initData = async () => {
    const typeRes = await getTypeList(currentMenu.key, currentTab);
    const statusRes = await getStatusList(currentMenu.key);
    form.resetFields();
    setKeyword('');
    setPageNum(1);
    setType('全部');
    setStatus('全部');
    setTypeOptions(typeRes.data.map((item) => ({ label: item, value: item })));
    setStatusOptions(statusRes.data.map((item) => ({ label: item, value: item })));
    setSearchModalVisible(false);
    setMessageVisible(false);
  };

  const queryTodoList = async () => {
    dispatch(changeGlobalLoading(true));
    contentRef.current.scrollTo(0, 0); // 回滚到列表顶部
    const params = {
      is_completed: currentTab,
      name: currentMenu.key,
      type,
      status,
      key: keyword,
      page: 1,
      num: pageSize,
    };
    try {
      const res: any = await getTodoList(params);
      setList(res.data.res);
      setPageInfo(res.data.index);
      setHasMore(res.data.res.length === pageSize);
      updatePageInfo?.(params.name, res.data.index.total);
      setPageNum(1);
    } catch (err) {
      console.log(err);
    } finally {
      setTimeout(() => {
        dispatch(changeGlobalLoading(false));
      }, 1000);
    }
  };

  const loadMore = async (page: number) => {
    if (!hasMore) {
      return;
    }
    const params = {
      is_completed: currentTab,
      name: currentMenu.key,
      type,
      status,
      key: keyword,
      page: page + 1,
      num: pageSize,
    };
    try {
      const res: any = await getTodoList(params);
      setList(list.concat(res.data.res));
      setPageInfo(res.data.index);
      setHasMore(res.data.res.length === pageSize);
      setPageNum(res.data.index.page);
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
      // 协同待办
      if (currentMenu.link) {
        setMessageVisible(true);
      } else {
        messageApi.open({
          type: 'warning',
          content: `该平台暂不支持跳转，请使用「${currentMenu.label}」查看详情`,
          style: {
            width: isMobile ? '240px' : 'auto',
            marginTop: isMobile ? '160px' : '60px',
            marginLeft: 'auto',
            marginRight: 'auto',
          },
        });
      }
    },
    [currentMenu.id],
  );

  const handleClickTodoBtn = () => {
    // let url = currentMenu.link;
    // if (url.includes('logintoken')) {
    //   url += encodeURIComponent(token);
    // }
    // window.open(url);
    const url = getTokenUrl(currentMenu.link);
    window.open(url);
  };

  const onChangePage = async (pageNumber: number, pageSize: number) => {
    dispatch(changeGlobalLoading(true));
    contentRef.current.scrollTo(0, 0);
    const params = {
      is_completed: currentTab,
      name: currentMenu.key,
      type,
      status,
      key: keyword,
      page: pageNumber,
      num: pageSize,
    };
    try {
      const res: any = await getTodoList(params);
      setList(res.data.res);
      setPageInfo(res.data.index);
      setHasMore(res.data.res.length === pageSize);
      updatePageInfo(params.name, res.data.index.total);
      setPageNum(pageNumber);
      setPageSize(pageSize);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(changeGlobalLoading(false));
    }
  };

  const renderHeader = () => {
    if (isMobile) {
      return (
        <div className={styles.headerMobile}>
          {!isInsert && (
            <div className={styles.title}>
              <h1>{currentMenu.label}</h1>
              {currentMenu.link && (
                <Button
                  className={styles.todoBtn}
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
                  disabled={!currentMenu.link}
                  onClick={handleClickTodoBtn}
                >
                  去处理
                </Button>
              )}
            </div>
          )}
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
            <li
              className={classNames(styles.searchBtn, {
                [styles.active]: Boolean(searchModalVisible || keyword),
              })}
            >
              <Button type="link" onClick={() => setSearchModalVisible(!searchModalVisible)}>
                <img src={Boolean(searchModalVisible || keyword) ? search_icon04 : search_icon02} />
                <span>{keyword || '查询'}</span>
              </Button>
            </li>
          </ul>
          {/* <div className={styles.searchWrapper}>
            <img src={arrow_left} />
            <Search placeholder="" onChange={onChangeKeyword} enterButton="搜索" />
          </div> */}
          <div
            className={classNames(styles.inputWrapper, { [styles.visible]: searchModalVisible })}
          >
            <Form form={form} colon={false}>
              <Form.Item name="keyword" initialValue="">
                <Input
                  // value={keyword}
                  ref={inputRef}
                  placeholder="在以上条件中查询"
                  autoComplete="off"
                  allowClear
                  size="large"
                  prefix={<img src={search_icon} width={16} height={16} />}
                  // suffix={<img src={close_icon} width={16} height={16} />}
                  onChange={onChangeKeyword}
                />
              </Form.Item>
            </Form>
          </div>
        </div>
      );
    }
    return (
      <div className={classNames(styles.header, isInsert && styles['header-insert'])}>
        <Row>
          {!isInsert && (
            <Col xs={24} sm={24} md={24} lg={8} xl={8}>
              <h1>{currentMenu.label}</h1>
            </Col>
          )}
          <Col xs={24} sm={24} md={24} lg={isInsert ? 24 : 16} xl={isInsert ? 24 : 16}>
            <Form form={form} colon={false}>
              <ul className={classNames(styles.params, isInsert && styles['insert-params'])}>
                <li>
                  <Form.Item name="type" label="类型" initialValue="全部">
                    <Select
                      showSearch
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
                  </Form.Item>
                </li>
                <li>
                  <Form.Item name="status" label="状态" initialValue="全部">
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
                          <Option
                            value={item.value}
                            label={item.label}
                            key={`${item.value}_${index}`}
                          >
                            <span>{item.label}</span>
                            {item.value === status && (
                              <CheckOutlined style={{ color: '#007AEB' }} />
                            )}
                          </Option>
                        );
                      })}
                    </Select>
                  </Form.Item>
                </li>
                <li>
                  <Form.Item name="keyword" initialValue="">
                    <Input
                      ref={inputRef}
                      style={{ width: 208 }}
                      allowClear
                      prefix={<img src={search_icon} width={16} height={16} alt="search" />}
                      placeholder="搜索"
                      autoComplete="off"
                      onChange={onChangeKeyword}
                      // onPressEnter={queryTodoList}
                    />
                  </Form.Item>
                </li>
                {currentMenu.link && (
                  <li className={styles.todoBtn}>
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
            </Form>
          </Col>
        </Row>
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
          <span>{currentTab === '1' ? '暂无待办' : '暂无已办'}</span>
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
    if (isMobile) {
      return null;
    }
    return (
      <div className={styles.footer}>
        {Boolean(list.length) && (
          <Pagination
            showTotal={() => `共${pageInfo.total}项`}
            showSizeChanger
            showQuickJumper
            current={pageNum}
            total={pageInfo.total}
            onChange={onChangePage}
          />
        )}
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
          className={classNames(styles.statusBar, isInsert && styles['statusBar-insert'])}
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
          className={classNames(styles.statusBar, isInsert && styles['statusBar-insert'])}
          onClick={() => {
            setStatusModalVisible(false);
          }}
        ></div>
        <div className={styles.wrapper}>
          <ul>
            {statusOptions.map((item, index) => (
              <li
                key={`${item.value}_${index}`}
                className={item.value === status ? styles.active : null}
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
      <div className={classNames(styles.searchModal, { [styles.visible]: searchModalVisible })}>
        <div
          className={classNames(styles.statusBar, isInsert && styles['statusBar-insert'])}
          onClick={() => {
            setSearchModalVisible(false);
          }}
        ></div>
        <div className={styles.inputWrapper}>
          <Form form={form} colon={false}>
            <Form.Item name="keyword" initialValue="">
              <Input
                // value={keyword}
                ref={inputRef}
                placeholder="在以上条件中查询"
                autoComplete="off"
                allowClear
                size="large"
                prefix={<img src={search_icon} width={16} height={16} />}
                // suffix={<img src={close_icon} width={16} height={16} />}
                onChange={onChangeKeyword}
              />
            </Form.Item>
          </Form>
        </div>
        <div
          className={styles.bg}
          onClick={() => {
            setSearchModalVisible(false);
          }}
        ></div>
      </div>
    );
  };

  return (
    <div className={styles.container}>
      {renderHeader()}
      <div className={styles.content} ref={contentRef}>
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
      {contextHolder}
      <div
        className={classNames(styles.messageWrapper, {
          [styles.show]: messageVisible,
          [styles.mobile]: isMobile,
        })}
      >
        <p className={styles.p1}>
          <img src={warning_icon} width={16} height={16} />
          <span>请点击此处「去处理」按钮，查看详情</span>
        </p>
        <p className={styles.p2}>
          <Button
            type="primary"
            size="small"
            onClick={() => setMessageVisible(false)}
            style={{ width: 88, height: 28 }}
          >
            我知道了
          </Button>
        </p>
      </div>
    </div>
  );
};

export default TodoTable;
