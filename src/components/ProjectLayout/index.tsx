import React, { createContext, useState } from 'react';
import { getTokenObj } from 'src/utils/cookie';
import { Button, Layout, Popover, App as AntApp, Col, Row } from 'antd';
import { checkAuthToLogin } from 'src/hooks/useLogin';
import defaultSettings from './config';
import styles from './index.less';
import { Outlet } from 'react-router-dom';

const UserInfoMenu: React.FC<{ nick?: string }> = ({ nick }) => {
  const { modal, message } = AntApp.useApp();
  const [open, setOpen] = useState<boolean>(false);
  // console.log({ modal });

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
  };

  const triggerToLogout = () => {
    handleOpenChange(false);
    modal.confirm({
      title: '退出登录',
      content: '是否确认退出登录？',
      onOk: () => {
        return new Promise(async (resolve, reject) => {
          try {
            localStorage.clear();
          } catch {}

          message.success('退出登录成功！将跳转登录页面', 0.5, () => {
            checkAuthToLogin(() => {});
          });
          resolve(true);
        });
      },
    });
  };

  return (
    <>
      <Popover
        placement="bottomRight"
        trigger="hover"
        open={open}
        onOpenChange={handleOpenChange}
        content={
          <>
            <Button type="text" block={true} onClick={triggerToLogout}>
              退出登录
            </Button>
          </>
        }
      >
        <span className={styles['nick']}>{nick}</span>
      </Popover>
    </>
  );
};

export const HeaderContext = createContext<
  (typeof defaultSettings)[keyof typeof defaultSettings] | null
>(null);

const HeaderLayout: React.FC<{ children?: JSX.Element; type?: keyof typeof defaultSettings }> = ({
  children,
  type = 'project',
}) => {
  const [userInfo] = useState<{ name: string; avatar: string }>(getTokenObj());

  return (
    <AntApp>
      <Layout className={styles['c-layout']}>
        <Layout.Header className={styles['header']}>
          <Row justify="space-between">
            <Col>
              <div className={styles['header-left']}>
                <img src={defaultSettings[type].iconUrl} alt=""></img>
                <span>{defaultSettings[type].name}</span>
              </div>
            </Col>
            <Col>
              <UserInfoMenu {...{ nick: userInfo?.name }}></UserInfoMenu>
            </Col>
          </Row>
        </Layout.Header>
        <Layout.Content style={{ height: 'calc(100vh - 56px)', background: '#fff' }}>
          <HeaderContext.Provider value={defaultSettings[type]}>
            <Outlet></Outlet>
          </HeaderContext.Provider>
        </Layout.Content>
      </Layout>
    </AntApp>
  );
};

export default HeaderLayout;
