import React, { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import {
  getGlobalLoading,
  getCurrentTab,
  changeCurrentTab,
  changeCurrentMenu,
  updateUserInfo,
  changeGlobalLoading,
} from 'src/features/global/globalSlice';
import { get } from 'src/utils/http';
import { Spin, Dropdown, Empty } from 'antd';
import { filePath } from 'src/utils/data';
import { removeToken } from 'src/utils/cookie';
import { sdkConfig, wxworkLogin, uniteLogin, onGetLoginParams } from 'src/login/config';
import { openAuth, backFetchQuery } from 'oauth-teams-ts/lib';
import useMediaQuery from 'use-media-antd-query';
import { getMenuList, getToDoListNum } from 'src/API/todoList';

import TodoTable from './components/TodoTable';

import logo from 'src/assets/icons/logo.png';
import menu_icon01 from 'src/assets/icons/menu_icon01.png';
import menu_icon02 from 'src/assets/icons/menu_icon02.png';
import arrow_left from 'src/assets/icons/arrow_left.png';
import styles from './index.less';
import classNames from 'classnames';
import { isMobileOnly } from 'react-device-detect';

const hideHeaderArray = ['/attendance/approval'];

export const useMobile = () => {
  const colSize = useMediaQuery();

  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    setIsMobile(['xs', 'sm', 'md'].includes(colSize));
  }, [colSize]);
  const changeOpen = (status: boolean) => {
    setOpen(status);
  };
  return { isMobile, open, onChangeOpen: changeOpen };
};

const TodoList = () => {
  const tabs = [
    { label: '待办', value: '1' },
    { label: '已办', value: '2' },
  ];
  const currentTab = useSelector(getCurrentTab);

  const globalLoading = useSelector(getGlobalLoading);
  const location = useLocation();
  const dispatch = useDispatch();
  const [currentMenuKey, setCurrentMenuKey] = useState(null);
  const [menus, setMenus] = useState([]);
  const [userinfo, setUserinfo] = useState(null);
  const [menuOpen, setMenuOpen] = useState(true);

  const { isMobile, open, onChangeOpen } = useMobile();

  const isShowHeader = () => {
    const backHideValue = hideHeaderArray.filter((item) => location.pathname.includes(item));

    if (backHideValue.length) {
      return false;
    } else {
      return true;
    }
  };

  useEffect(() => {
    initialApp();
  }, []);

  const initialApp = async () => {
    try {
      const userInfo: any = await get('/admin/user/info');
      setUserinfo(userInfo.data.user);
      dispatch(updateUserInfo(userInfo.data.user));
      queryMenu(currentTab);
    } catch (err) {
      console.log(err);
      logout();
    }
  };

  // 切换tab时，查询待办菜单
  const changeTab = async (value: string) => {
    if (globalLoading) {
      return;
    }
    dispatch(changeGlobalLoading(true));
    dispatch(changeCurrentTab(value));
    queryMenu(value);
    if (open) {
      onChangeOpen(false);
    }
  };

  const [numList, setNumList] = useState<number[]>([]);
  const getNum = async (list: { name: string }[]) => {
    if (!list.length) {
      setNumList([]);
      return;
    }
    try {
      const res = await Promise.allSettled(list.map(({ name }) => getToDoListNum(name)));
      setNumList(
        res.map((item) => (item.status === 'fulfilled' ? item.value?.data?.todo_num || 0 : 0)),
      );
    } catch {}
  };

  const queryMenu = async (value: string) => {
    try {
      getNum([]);
      const res: any = await getMenuList(value);
      const menus = res.data.map((item) => ({
        label: item.display_name,
        id: `tab${value}_${item.name}`,
        key: item.name.toString(),
        todo_num: item.todo_num,
        link: isMobileOnly ? item.homepage_url : item.other_platform_link,
      }));
      if (value === '1') getNum(res.data || []);
      dispatch(changeCurrentMenu(menus[0]));
      setMenus(menus);
      setCurrentMenuKey(menus[0].key);
    } catch (err) {
      console.log(err);
    } finally {
      dispatch(changeGlobalLoading(false));
    }
  };

  const onClickMenu = useCallback(
    (item: any, currentMenuKey: string) => () => {
      if (item.key === currentMenuKey) {
        return;
      }
      if (globalLoading) {
        return;
      }
      dispatch(changeGlobalLoading(true));
      setCurrentMenuKey(item.key);
      dispatch(changeCurrentMenu(item));
      onChangeOpen(false);
    },
    [],
  );

  const updatePageInfo = (menu_id: string, total: number) => {
    // const newMenus = JSON.parse(JSON.stringify(menus));
    // newMenus.forEach(item => {
    //   if (item.key === menu_id) {
    //     item.todo_num = total;
    //   }
    // })
    // setMenus(newMenus);
  };

  const toggleMenuOpen = () => {
    setMenuOpen(!menuOpen);
  };

  const logout = () => {
    dispatch(updateUserInfo(null));
    removeToken();
    const { wxworkParams, uniteParams } = onGetLoginParams(
      backFetchQuery(window.location.origin) as any,
    );
    openAuth(
      sdkConfig,
      () => wxworkLogin(wxworkParams),
      () => uniteLogin(uniteParams),
      (e, text) => {
        console.log(e, text, 'e');
      },
    );
  };

  const renderHeader = () => {
    return (
      <div className={classNames(styles.header, { [styles.mobile]: isMobile })}>
        {isMobile && (
          <span className={styles.drawer} onClick={() => onChangeOpen(true)}>
            <img src={open ? menu_icon02 : menu_icon01} alt="menu_icon" />
          </span>
        )}
        <div className={styles.logo}>
          <img src={logo} alt="logo" />
          <span>统一待办</span>
        </div>
        {userinfo && (
          <Dropdown menu={{ items: [{ key: '1', label: <span onClick={logout}>退出</span> }] }}>
            <div className={styles.userinfo}>
              <img src={`${filePath}${userinfo.avatar}`} alt="avatar" />
              {/* <span>{userinfo.nick}</span> */}
            </div>
          </Dropdown>
        )}
      </div>
    );
  };

  const renderSlider = () => {
    if (isMobile) {
      return (
        <div
          className={classNames(styles.slider, {
            [styles.mobileMenu]: isMobile,
            [styles.open]: open,
          })}
        >
          <div
            className={styles.statusBar}
            onClick={() => {
              onChangeOpen(false);
            }}
          ></div>
          <div className={styles.wrapper}>
            <ul className={styles.tabs}>
              {tabs.map((tab) => (
                <li key={tab.value} onClick={() => changeTab(tab.value)}>
                  <span className={currentTab === tab.value ? styles.active : null}>
                    {tab.label}
                  </span>
                </li>
              ))}
            </ul>
            <div className={styles.menusWrapper}>
              <ul>
                {menus.map((item, index) => (
                  <li
                    key={`${item.key}_${index}`}
                    className={item.key === currentMenuKey ? styles.active : null}
                    onClick={onClickMenu(item, currentMenuKey)}
                  >
                    <span className={styles.label}>{item.label}</span>
                    <span className={styles.num}>{numList?.[index]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className={styles.bg} onClick={() => onChangeOpen(false)}></div>
        </div>
      );
    } else {
      return (
        <div
          className={classNames(styles.slider, {
            [styles.pcMenu]: !isMobile,
            [styles.menuHide]: !menuOpen,
          })}
        >
          <ul className={styles.tabs}>
            {tabs.map((tab) => (
              <li key={tab.value} onClick={() => changeTab(tab.value)}>
                <span className={currentTab === tab.value ? styles.active : null}>{tab.label}</span>
              </li>
            ))}
          </ul>
          <div className={styles.menusWrapper}>
            <ul>
              {menus.map((item, index) => (
                <li
                  key={item.key}
                  className={item.key === currentMenuKey ? styles.active : null}
                  onClick={onClickMenu(item, currentMenuKey)}
                >
                  <span className={styles.label}>{item.label}</span>
                  <span className={styles.num}>{numList[index]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            className={classNames(styles.foldButton, { [styles.hide]: !menuOpen })}
            onClick={toggleMenuOpen}
          >
            <img src={arrow_left} />
          </div>
        </div>
      );
    }
  };

  const showHeader = isShowHeader();

  return (
    <div className={classNames(styles.app, { [styles.mobile]: isMobile })}>
      {showHeader && renderHeader()}
      <div className={styles.main}>
        {showHeader && renderSlider()}
        {menus.length ? (
          <div className={styles.container}>
            <TodoTable isMobile={isMobile} updatePageInfo={updatePageInfo} />
          </div>
        ) : (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ width: '100%' }} />
        )}
      </div>
      {globalLoading && (
        <div className={styles.globalLoading}>
          <Spin size="large" tip="数据加载中..." />
        </div>
      )}
    </div>
  );
};

export default TodoList;
