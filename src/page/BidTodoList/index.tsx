import React, { forwardRef, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useReactive, useRequest, useSize } from 'ahooks';
import {
  getTodoList,
  getToDoListNum,
  getTypeList,
  getStatusList,
  getApplication,
} from 'src/API/todoList';
import {
  Button,
  ConfigProvider,
  Form,
  Input,
  Pagination,
  Popover,
  Select,
  Tabs,
  App as AntApp,
} from 'antd';
import { merge } from 'lodash';
import Icon from '@ant-design/icons';
import { ReactComponent as CommonSearchSvg } from 'src/assets/icons/CommonSearch.svg';
import { ReactComponent as CommonDownSvg } from 'src/assets/icons/CommonDown.svg';
import { checkAuthToLogin } from 'src/hooks/useLogin';
import { getTokenObj } from 'src/utils/cookie';

import empty_img from 'src/assets/image/none.png';

const ToDoList = forwardRef<
  HTMLDivElement,
  {
    list: Awaited<ReturnType<typeof getTodoList>>['data']['res'];
    is_completed: string;
  }
>(({ list, is_completed }, ref) => {
  return (
    <div className="h-full  overflow-y-auto px-[24px]" ref={ref}>
      {list?.map((item, index) => (
        <div
          key={`${JSON.stringify(item)}_${is_completed}_${index}`}
          className="flex flex-col gap-[8px] border-0 border-b border-solid border-[#E5E5E5] py-[16px]"
        >
          <div className="line-clamp-2 text-[14px] leading-[20px] text-black">{item.mEMO}</div>
          <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[8px] text-[12px] leading-[18px] text-[#7F7F7F]">
            <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[8px]">
              <div className="text-nowrap rounded-[2px] bg-[#E5E5E5] px-[4px] text-[#595959]">
                {item.bOESTATUS}
              </div>
              <div className="text-nowrap rounded-[2px] bg-[#E5E5E5] px-[4px] text-[#595959]">
                {item.bOETYPENAME}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[8px]">
              <div className="text-nowrap">到达时间: {item.date}</div>
              <div className="text-nowrap">发起人: {item.bOEEMPLOYEENAME}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
});

const BidTodoListContent = () => {
  const params = useParams();
  const [form] = Form.useForm<Parameters<typeof getTodoList>[number]>();
  const pageState = useReactive({ page: 1, num: 10, total: 0 });
  const [is_completed, setIsCompleted] = useState<string>('1');
  const { data: typeData, run: typeRun } = useRequest(
    (is_completed_value?: string) => getTypeList(params.name, is_completed_value || is_completed),
    {
      refreshDeps: [params.name],
    },
  );
  const { data: numData } = useRequest(() => getToDoListNum(params.name), {
    refreshDeps: [params.name],
  });
  const { data: statusData } = useRequest(() => getStatusList(params.name), {
    refreshDeps: [params.name],
  });
  const { run, loading, data } = useRequest(
    (toParams) =>
      getTodoList({
        name: params.name,
        page: pageState.page,
        num: pageState.num,
        is_completed,
        ...form.getFieldsValue(),
        ...toParams,
      }),
    {
      refreshDeps: [params.name],
      onFinally: (...[, res]) => {
        if (res?.data?.index) merge(pageState, res?.data?.index);
      },
    },
  );

  const onFinish = (values: Parameters<typeof getTodoList>[number]) => {
    run({ ...values, page: 1 });
  };

  const wrapperRef = useRef<HTMLDivElement>(null);
  const size = useSize(wrapperRef);
  const scrollRef = useRef<HTMLDivElement>(null);
  // const scrollData = useScroll(scrollRef);

  // useEffect(() => {
  //   // console.log(scrollData?.top, size?.height, loading);
  //   if (scrollData?.top > size?.height) {
  //     run({ page: pageState.page + 1 });
  //   }
  // }, [scrollData?.top, size?.height]);
  return (
    <div className="flex h-full flex-col gap-[16px] overflow-hidden  pb-[24px]">
      <div className="flex flex-none flex-col  gap-[16px] px-[24px] sm:gap-[12px]">
        <div>
          <Tabs
            items={[
              {
                key: '1',
                label: `待办${numData?.data?.todo_num ? `(${numData?.data?.todo_num})` : ''}`,
              },
              {
                key: '2',
                label: '已办',
              },
            ]}
            onChange={(key) => {
              setIsCompleted(key);
              form.resetFields(['type', 'status', 'key']);
              typeRun(key);
              run({ page: 1, is_completed: key });
            }}
          ></Tabs>
        </div>
        <Form colon={false} form={form} onFinish={onFinish} layout="inline">
          <div className="flex flex-wrap items-center gap-x-[16px] gap-y-[8px]">
            <Form.Item label="类型" name="type">
              <Select
                options={typeData?.data?.map((item) => ({ label: item, value: item })) || []}
                placeholder="搜索类型"
                style={{ width: 220 }}
                suffixIcon={
                  <Icon component={CommonDownSvg} style={{ fontSize: 16, color: '#595959' }}></Icon>
                }
              ></Select>
            </Form.Item>
            <Form.Item label="状态" name="status">
              <Select
                options={statusData?.data?.map((item) => ({ label: item, value: item })) || []}
                placeholder="搜索状态"
                style={{ width: 220 }}
                suffixIcon={
                  <Icon component={CommonDownSvg} style={{ fontSize: 16, color: '#595959' }}></Icon>
                }
              ></Select>
            </Form.Item>
            <Form.Item label="搜索" name="key">
              <Input
                placeholder="搜索待办名称"
                width={320}
                prefix={
                  <Icon component={CommonSearchSvg} style={{ fontSize: 16, color: '#A6A6A6' }} />
                }
              ></Input>
            </Form.Item>
            <Form.Item>
              <Button
                htmlType="submit"
                loading={loading}
                type="primary"
                icon={<Icon component={CommonSearchSvg} style={{ fontSize: 16 }}></Icon>}
              >
                查询
              </Button>
            </Form.Item>
          </div>
        </Form>
      </div>
      <div className="flex-auto overflow-hidden" ref={wrapperRef}>
        {!data?.data?.res?.length ? (
          <div className="flex h-full w-full items-center justify-center text-center">
            <div>
              <img src={empty_img} alt="" className="block h-40 w-40"></img>
              <div className="text-[16px] text-[#7f7f7f]">
                暂无{is_completed === '1' ? '待办' : '已办'}
              </div>
            </div>
          </div>
        ) : (
          <ToDoList list={data?.data?.res} is_completed={is_completed} ref={scrollRef}></ToDoList>
        )}
      </div>
      {/* {!isMobileOnly && ( */}
      <div className="flex flex-none items-center justify-center  px-[24px]">
        <Pagination
          pageSize={pageState.num}
          current={pageState.page}
          total={pageState.total}
          onChange={(page, num) => {
            run({ page, num });
          }}
          onShowSizeChange={() => {}}
          showTotal={(total) => `共${total}项`}
          showLessItems={size?.width < 640}
          showQuickJumper
          showSizeChanger
        ></Pagination>
      </div>
      {/* )} */}
    </div>
  );
};

const UserInfoMenu: React.FC = () => {
  const { modal, message } = AntApp.useApp();
  const [open, setOpen] = useState<boolean>(false);
  // console.log({ modal });
  const [userInfo] = useState<{ name: string; avatar: string }>(getTokenObj());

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
        <img
          src={`${process.env.REACT_APP_FILEPATH}${userInfo.avatar}`}
          alt=""
          className="block h-8 w-8 cursor-pointer rounded-full"
        ></img>
      </Popover>
    </>
  );
};

function BidTodoList() {
  const params = useParams();
  const { data } = useRequest(() => getApplication({ app_name: params.name }), {
    refreshDeps: [params.name],
  });
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#007AEB',
          borderRadius: 4,
          colorTextPlaceholder: '#A6A6A6',
          colorBorder: '#CCCCCC',
        },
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
          Form: {
            labelColor: '#595959',
            itemMarginBottom: 0,
          },
        },
      }}
    >
      <AntApp>
        <div className="flex h-dvh flex-col gap-[24px] overflow-hidden">
          <div className="flex h-[56px] flex-none items-center justify-between px-[24px]">
            <div className="flex items-center gap-[8px]">
              <img
                src={
                  data?.data?.logo || `${process.env.REACT_APP_FILEPATH}/icon/logo/bid_logo_64.png`
                }
                alt=""
                className="block h-8 w-8"
              />
              <div className="text-[16px] font-medium leading-[24px] text-black">
                {data?.data?.display_name || '系统名'}
              </div>
            </div>
            <UserInfoMenu></UserInfoMenu>
          </div>
          <div className="flex-auto overflow-hidden">
            <BidTodoListContent></BidTodoListContent>
          </div>
        </div>
      </AntApp>
    </ConfigProvider>
  );
}

export default BidTodoList;
