import { useRequest, useSize } from 'ahooks';
import { Button, ConfigProvider, DatePicker, Spin } from 'antd';
import dayjs from 'dayjs';
import React, { useRef, useState } from 'react';
import { postWorklogShowInCalendar } from 'src/services/worklog';
import { twMerge } from 'tailwind-merge';
import VirtualList, { ListRef } from 'rc-virtual-list';
import { ReactComponent as BlankIcon } from 'src/assets/icons/blank.svg';
import { getTokenUrl } from '../todoListH5';

function WorkLog() {
  const [all, setAll] = useState<boolean>(true);
  const [time_period, setTimePeriod] = useState<number>(dayjs().valueOf());
  const [list, setList] = useState<API.postWorklogShowInCalendarModel[]>([]);
  const pageRef = useRef<number>(1);
  const hasMoreRef = useRef<boolean>(true);
  const { loading, run } = useRequest(
    (
      params: Omit<API.postWorklogShowInCalendarParams, 'time_period' | 'beginAt' | 'endAt'> & {
        time_period?: number;
      },
    ) =>
      postWorklogShowInCalendar({
        all,
        page: pageRef.current,
        num: 20,
        ...params,
        // time_period: dayjs(params?.time_period || time_period).format('YYYY年M月第wo'),
        beginAt: dayjs(params?.time_period || time_period)
          .startOf('week')
          .format('YYYY-MM-DD'),
        endAt: dayjs(params?.time_period || time_period)
          .endOf('week')
          .format('YYYY-MM-DD'),
      }),
    {
      // refreshDeps: [all, time_period],
      onSuccess: (data, params) => {
        hasMoreRef.current =
          data?.data?.index?.total > data?.data?.index?.num * data?.data?.index?.page;
        // console.log(123, params[0]);
        if (!params?.[0]?.page) {
          setList(data?.data?.res || []);
          pageRef.current = 1;
          return;
        }

        if (params?.[0]?.page === 1) {
          setList(data?.data?.res || []);
          pageRef.current = 1;
          return;
        }
        if (params?.[0]?.page > 1 && pageRef.current < params?.[0]?.page) {
          setList((pre) => [...pre, ...(data?.data?.res || [])]);
          pageRef.current = data?.data?.index?.page || pageRef.current;
          return;
        }
      },
    },
  );

  const wrapperRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<ListRef>(null);
  const size = useSize(wrapperRef);
  const onScroll = (e: React.UIEvent<HTMLElement, UIEvent>) => {
    if (!size?.height || loading || !hasMoreRef.current) return;
    if (Math.abs(e.currentTarget.scrollHeight - e.currentTarget.scrollTop - size?.height) <= 16) {
      run({ page: pageRef.current + 1 });
    }
  };
  const triggerToWriteDay = () => {
    window.open(getTokenUrl(`${process.env.REACT_APP_SKIPORIGAN}/teams-project/day`), '_blank');
    // const token = localStorage.getItem('token') || '{}';
    // window.open(`${process.env.REACT_APP_SKIPORIGAN}/teams-project/day?logintoken=${token}`);
  };
  return (
    <ConfigProvider
      theme={{
        token: {
          lineHeight: 20 / 14,
          borderRadius: 4,
          colorPrimary: '#007AEB',
          colorBorder: '#CCCCCC',
        },
        components: {
          Button: {
            lineHeight: 20 / 14,
            paddingBlock: 4,
            paddingInline: 16,
            controlHeight: 28,
          },
          DatePicker: {
            lineHeight: 20 / 14,
            controlHeight: 28,
          },
        },
      }}
    >
      <div className="flex h-dvh flex-col gap-2 overflow-hidden text-sm">
        <div className="flex flex-none flex-wrap items-center justify-between gap-2 px-4 pt-1">
          <div className="flex flex-auto flex-wrap items-center gap-[8px]">
            <div className="flex flex-nowrap gap-[8px] rounded bg-[#F9F9FA] p-0.5">
              <div
                className={twMerge(
                  'cursor-pointer text-nowrap rounded-sm px-[25px] py-0.5 text-[#595959] hover:text-[#007AEB]',
                  all && 'bg-[#E5F1FD] font-medium text-[#007AEB]',
                )}
                onClick={() => {
                  setAll(true);
                  run({ all: true, page: 1 });
                }}
              >
                团队
              </div>
              <div
                className={twMerge(
                  'cursor-pointer text-nowrap rounded-sm px-[25px] py-0.5 text-[#595959] hover:text-[#007AEB]',
                  !all && 'bg-[#E5F1FD] font-medium text-[#007AEB]',
                )}
                onClick={() => {
                  setAll(false);
                  run({ all: false, page: 1 });
                }}
              >
                个人
              </div>
            </div>
            <div>
              <DatePicker
                picker="week"
                format="第wo"
                value={dayjs(time_period)}
                style={{ width: '104px' }}
                onChange={(e) => {
                  setTimePeriod(e.valueOf());
                  run({ time_period: e.valueOf(), page: 1 });
                }}
                allowClear={false}
              ></DatePicker>
            </div>
          </div>
          <div className="flex-none">
            <Button type="primary" onClick={triggerToWriteDay}>
              写日报
            </Button>
          </div>
        </div>
        <div className="flex-auto overflow-hidden" ref={wrapperRef}>
          {!loading && !list?.length && (
            <div className="flex h-full items-center justify-center">
              <div>
                <BlankIcon style={{ width: 156, height: 156 }}></BlankIcon>
                <div className="mt-4 text-center text-sm text-[#7F7F7F]">这里空空如也～</div>
              </div>
            </div>
          )}
          <Spin spinning={loading}>
            <VirtualList
              itemKey={(item) => JSON.stringify(item)}
              data={list}
              virtual
              itemHeight={98}
              height={size?.height}
              onScroll={onScroll}
              ref={listRef}
              styles={{
                verticalScrollBar: {
                  width: 6,
                },
                verticalScrollBarThumb: {
                  backgroundColor: '#cacaca',
                },
              }}
            >
              {(item) => (
                <div key={JSON.stringify(item)} className="px-4 pb-4 pt-1">
                  <div className="mb-2 flex items-center gap-2">
                    <img
                      src={`${process.env.REACT_APP_FILEPATH}${item.avatar}`}
                      alt=""
                      className="block h-6 w-6 flex-none overflow-hidden rounded"
                    ></img>
                    <div className="text-nowrap text-sm text-[#262626]">{item.real_name}</div>
                    <div className="text-[12px] leading-[18px]  text-[#7F7F7F]">
                      {dayjs(item.busi_date).format('YYYY年MM月DD日')}
                    </div>
                  </div>
                  <div className="mb-2 line-clamp-3 text-sm text-black" title={item.content}>
                    {item.content}
                  </div>
                  <div className="flex items-center gap-x-2 gap-y-1">
                    <div className="text-nowrap rounded-sm bg-[#E1EFFE] px-1 text-[12px] leading-[18px] text-[#3491FA]">
                      {item.work_hour}小时
                    </div>
                    <div className="text-nowrap text-[12px] leading-[18px] text-[#7F7F7F]">
                      所属项目：{item.project_name}
                    </div>
                  </div>
                </div>
              )}
            </VirtualList>
          </Spin>
        </div>
      </div>
    </ConfigProvider>
  );
}

export default WorkLog;
