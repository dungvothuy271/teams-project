import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation } from 'react-router-dom';
import {
  getGlobalLoading,
  getCurrentTab,
  changeCurrentTab,
  changeCurrentMenu,
  updateUserInfo,
} from 'src/features/global/globalSlice';
import { get } from 'src/utils/http';
import type { MenuProps } from 'antd';
import { MenuUnfoldOutlined } from '@ant-design/icons';
import { Menu, Spin, Dropdown, Empty, Drawer, Col, Row } from 'antd';
import { filePath } from 'src/utils/data';
import { removeToken } from 'src/utils/cookie';
import { sdkConfig, wxworkLogin, uniteLogin, onGetLoginParams } from 'src/login/config';
import { openAuth, backFetchQuery } from 'oauth-teams-ts/lib';
import useMediaQuery from 'use-media-antd-query';
import { getMenuList } from 'src/API/todoList';

import TodoTable from './components/TodoTable';

import logo from 'src/assets/icons/logo.png';
import styles from './index.less';

const hideHeaderArray = ['/attendance/approval'];

export const useMobile = () => {
  const colSize = useMediaQuery();

  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);

  useEffect(() => {
    setIsMobile(['xs', 'sm'].includes(colSize));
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
  const [currentMenu, setCurrentMenu] = useState(null);
  const [menus, setMenus] = useState([]);
  const [userinfo, setUserinfo] = useState(null);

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
    const userInfo: any = await get('/admin/user/info');
    setUserinfo(userInfo.data.user);
    dispatch(updateUserInfo(userInfo.data.user));
    queryMenu(currentTab);
  };

  // 切换tab时，查询待办菜单
  const changeTab = async (value: string) => {
    dispatch(changeCurrentTab(value));
    queryMenu(value);
  };

  const queryMenu = async (value: string) => {
    const res: any = await getMenuList(value);
    const menus = res.data.map((item) => ({
      label: item.name,
      key: item.menu_id.toString(),
      link: item.other_platform_link,
    }));
    dispatch(changeCurrentMenu(menus[0]));
    setMenus(menus);
    setCurrentMenu(menus[0].key);
  };

  const onClickMenu: MenuProps['onClick'] = (e) => {
    setCurrentMenu(e.key);
    const currentMenu = menus.find((item) => item.key === e.key);
    dispatch(changeCurrentMenu(currentMenu));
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
      <div className={styles.header}>
        <Row align="middle">
          {isMobile && (
            <Col>
              <MenuUnfoldOutlined
                style={{
                  fontSize: '20px',
                  marginLeft: '10px',
                  marginRight: '20px',
                  marginTop: '4px',
                }}
                onClick={() => {
                  onChangeOpen?.(true);
                }}
              />
            </Col>
          )}
          <Col>
            <Link to="/" className={styles.logo}>
              <img src={logo} alt="logo" />
              <span>统一待办</span>
            </Link>
          </Col>
        </Row>
        {userinfo && (
          <Dropdown menu={{ items: [{ key: '1', label: <span onClick={logout}>退出</span> }] }}>
            <div className={styles.userinfo}>
              <img src={`${filePath}${userinfo.avatar}`} width="32" height="32" alt="avatar" />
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
        <Drawer
          open={open}
          placement="left"
          closable={false}
          bodyStyle={{ padding: 0 }}
          width="224px"
          onClose={() => {
            onChangeOpen(false);
          }}
        >
          <div className={styles.slider}>
            <div className={styles.menusWrapper}>
              <Menu
                mode="inline"
                selectedKeys={[currentMenu]}
                onClick={onClickMenu}
                items={menus}
              />
            </div>
          </div>
        </Drawer>
      );
    } else {
      return (
        <div className={styles.slider}>
          <ul className={styles.tabs}>
            {tabs.map((tab) => (
              <li key={tab.value} onClick={() => changeTab(tab.value)}>
                <span className={currentTab === tab.value ? styles.active : null}>{tab.label}</span>
              </li>
            ))}
          </ul>
          <div className={styles.menusWrapper}>
            <Menu mode="inline" selectedKeys={[currentMenu]} onClick={onClickMenu} items={menus} />
          </div>
        </div>
      );
    }
  };

  const showHeader = isShowHeader();

  return (
    <div className={styles.app}>
      {showHeader && renderHeader()}
      <div className={styles.main} style={{ paddingTop: isShowHeader() ? 56 : 0 }}>
        {showHeader && renderSlider()}
        {menus.length ? (
          <div className={styles.container}>
            <TodoTable />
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
