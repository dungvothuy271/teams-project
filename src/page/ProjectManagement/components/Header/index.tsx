import React, { Fragment, memo, useContext, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import classNames from 'classnames';
import { iconUrl } from 'src/config';
import { ChosenIcon, DownIcon, ExitIcon } from 'src/components/common/Icons';
import { ConfigProvider, Popover } from 'antd';
import { HeaderContext, HeaderProvider, ViewEditProvider } from '../../context';
import { ViewShowListModal } from '../ViewManagement';
import { App } from 'antd';

import { getTokenObj } from 'src/utils/cookie';
import { checkAuthToLogin } from 'src/hooks/useLogin';

const CommonJson = {
  view: {
    list: [
      { path: '/projectManagement/home', name: '首页' },
      { path: '/projectManagement/controlAnalysis', name: '管控分析' },
      { path: '/projectManagement/projectLibrary', name: '项目库' },
    ],
  },
  project: {
    list: [
      { path: '/projectManagement/project/home', name: '首页' },
      { path: '/projectManagement/project/controlAnalysis', name: '管控分析' },
      { path: '/projectManagement/project/managementProcess', name: '管理流程' },
      { path: '/projectManagement/project/productionProcess', name: '生产流程' },
    ],
  },
};

const RightMenuList = memo(({ type = 'view' }: { type?: 'project' | 'view' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  console.log('reload RightMenuList');
  return (
    <>
      {CommonJson[type].list.map((item) => (
        <div
          key={item.path}
          className={classNames(
            'h-11 flex-none cursor-pointer rounded  px-6 text-sm leading-[44px] no-underline transition-all hover:bg-[#F2F2F2]',
            location.pathname === item.path ? 'bg-[#E5F1FD] text-[#007AEB]' : 'bg-white text-black',
          )}
          // to={item.path}
          onClick={() => {
            if (type === 'view') {
              const view_show_id = searchParams.get('view_show_id');
              navigate({ pathname: item.path, search: `?view_show_id=${view_show_id}` });
              return;
            }
            const project_code = searchParams.get('project_code');
            const project_name = searchParams.get('project_name');
            navigate({
              pathname: item.path,
              search: `?project_code=${project_code}&project_name=${project_name}`,
            });
          }}
        >
          {item.name}
        </div>
      ))}
    </>
  );
});

const ViewShowList = memo(
  ({
    onChangeOpen,
    children,
  }: {
    onChangeOpen: React.Dispatch<React.SetStateAction<boolean>>;
    children?: React.ReactNode;
  }) => {
    const { onChange, data, list } = useContext(HeaderContext);
    console.log('reload viewShowList');
    return (
      <>
        <div style={{ maxHeight: '50vh' }} className="overflow-auto">
          {list.map(({ name, list }, i) => (
            <div key={i}>
              <div className="px-3 text-xs leading-8  text-[#7F7F7F]">{name}</div>
              <div>
                {list.map((item, j) => {
                  const isChosen = item.view_show_id === data.view_show_id;
                  return (
                    <div
                      className={classNames(
                        'flex cursor-pointer items-center justify-between px-3 py-2 hover:bg-[#F2F2F2]',
                        isChosen ? 'bg-[#F2F2F2]' : '',
                      )}
                      key={`${j}-${item.view_dept_id}-${item.view_id}`}
                      onClick={() => {
                        onChange(item);
                        onChangeOpen?.(false);
                      }}
                    >
                      <div className="flex-auto text-sm text-black">{item.view_name}</div>
                      <div className="h-5 flex-none leading-5">
                        <ChosenIcon
                          className={classNames(
                            'text-xl leading-5 text-[#007AEB]',
                            isChosen ? 'opacity-1' : 'opacity-0',
                          )}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        {children}
      </>
    );
  },
);

const ViewChosenBox = memo(({ type = 'view' }: { type?: 'project' | 'view' }) => {
  const [open, setOpen] = useState<boolean>(false);

  const { data } = useContext(HeaderContext);

  const ViewShowListModalRef = useRef(null);
  const [urlSearchParams] = useSearchParams();
  const project_name = urlSearchParams.get('project_name');
  const project_code = urlSearchParams.get('project_code');
  console.log('ViewChosenBox');
  if (type === 'project') {
    return (
      <div
        className={classNames(
          '  flex-auto  cursor-pointer items-center justify-between truncate text-sm text-black   hover:text-[#3395EF]',
        )}
        key="project"
        title={`${project_name}-${project_code}`}
      >
        {project_name}-{project_code}
      </div>
    );
  }

  return (
    <Fragment key="view">
      <Popover
        zIndex={2}
        content={
          <ViewShowList onChangeOpen={setOpen}>
            <div
              onClick={() => {
                setOpen(false);
                ViewShowListModalRef.current?.show();
              }}
              className="cursor-pointer border-0 border-t border-solid border-[#E5E5E5] px-3 py-2"
            >
              <div className="text-sm text-[#007AEB]">管理视图</div>
            </div>
          </ViewShowList>
        }
        overlayInnerStyle={{ padding: '4px 0', width: '320px' }}
        trigger={'click'}
        open={open}
        onOpenChange={(visible) => {
          setOpen(visible);
        }}
      >
        <div
          className={classNames(
            'flex h-full min-w-[256px]  cursor-pointer items-center justify-between   hover:text-[#3395EF]',
            !open ? 'text-black' : 'text-[#007AEB]',
          )}
        >
          <div className="flex-auto text-sm text-inherit">{data.view_name}</div>
          <div className="flex-none">
            <DownIcon
              className={classNames('transition', open ? 'rotate-180' : 'rotate-0')}
            ></DownIcon>
          </div>
        </div>
      </Popover>
      <ViewShowListModal ref={ViewShowListModalRef}></ViewShowListModal>
    </Fragment>
  );
});

const Header = ({ type = 'view' }: { type?: 'project' | 'view' }) => {
  const [userName] = useState<string>((getTokenObj() || {})?.['name']?.slice(0, 2) || '--');
  return (
    <ConfigProvider theme={{ token: { colorPrimary: '#007AEB' } }}>
      <App>
        <HeaderProvider type={type}>
          <ViewEditProvider type={type}>
            <div className="flex h-screen min-w-[1000px] flex-col overflow-hidden">
              <div className="w-full flex-none  border-x-0 border-b border-t-0 border-solid border-[#E5E5E5]">
                <div className="box-border flex h-16 w-full flex-row items-center justify-between gap-x-6 px-6">
                  <div className="flex h-full items-center">
                    <img src={iconUrl} alt="" className="mr-2 block h-8 w-8 flex-none"></img>
                    <div className="c-000 flex-none text-base font-medium">项目管理系统</div>
                    <div className="mx-4 h-5 w-[1px]   flex-none  bg-[#D8D8D8]"></div>
                    <ViewChosenBox type={type}></ViewChosenBox>
                  </div>
                  <div className="flex  min-w-[400px] items-center justify-end gap-x-6 lg:gap-x-[80px]">
                    <div className="flex gap-x-6">
                      <RightMenuList type={type}></RightMenuList>
                    </div>
                    <div>
                      <Popover
                        overlayInnerStyle={{ padding: 0, width: '108px' }}
                        content={
                          <div className=" py-1">
                            <div
                              className="flex cursor-pointer flex-row items-center gap-x-2 px-3 py-2 text-sm text-black  transition-all hover:bg-[#F2F2F2]"
                              onClick={() => {
                                checkAuthToLogin();
                              }}
                            >
                              <ExitIcon className="text-base"></ExitIcon>退出登陆
                            </div>
                          </div>
                        }
                        placement="bottomRight"
                      >
                        <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#007AEB]">
                          <div className="scale-90 text-xs text-white">{userName}</div>
                        </div>
                      </Popover>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex-auto overflow-hidden">
                <Outlet></Outlet>
              </div>
            </div>
          </ViewEditProvider>
        </HeaderProvider>
      </App>
    </ConfigProvider>
  );
};

export default Header;
