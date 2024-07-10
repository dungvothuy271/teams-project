import { useRequest, useSize } from 'ahooks';
import { Button, ConfigProvider, DatePicker, Spin } from 'antd';
import dayjs from 'dayjs';
import moment from 'moment';
import React, { useRef, useState } from 'react';
import { postWorklogShowInCalendar } from 'src/services/worklog';
import { twMerge } from 'tailwind-merge';
import VirtualList from 'rc-virtual-list';

function WorkLog() {
  const [all, setAll] = useState<boolean>(true);
  const [time_period, setTimePeriod] = useState<number>(dayjs().valueOf());
  const [list, setList] = useState<API.postWorklogShowInCalendarModel[]>([]);
  const { loading, run } = useRequest(
    (params: Omit<API.postWorklogShowInCalendarParams, 'time_period'> & { time_period?: number }) =>
      postWorklogShowInCalendar({
        all,
        ...params,
        time_period: dayjs(params?.time_period || time_period).format('YYYY年M月第wo'),
      }),
    {
      // refreshDeps: [all, time_period],
      onSuccess: (data, params) => {
        // console.log(params, data);
        setList(data?.data?.res || []);
      },
    },
  );

  const wrapperRef = useRef<HTMLDivElement>(null);
  const size = useSize(wrapperRef);
  const onScroll = () => {};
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
        <div className="flex flex-none items-center justify-between gap-2">
          <div className="flex flex-auto items-center gap-[8px]">
            <div className="flex flex-nowrap gap-[8px] rounded bg-[#F9F9FA] p-0.5">
              <div
                className={twMerge(
                  'cursor-pointer text-nowrap rounded-sm px-[25px] py-0.5 text-[#595959] hover:text-[#007AEB]',
                  all && 'bg-[#E5F1FD] font-medium text-[#007AEB]',
                )}
                onClick={() => {
                  setAll(true);
                  run({ all: true });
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
                  run({ all: false });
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
                  run({ time_period: e.valueOf() });
                }}
              ></DatePicker>
            </div>
          </div>
          <div className="flex-none">
            <Button type="primary">写日报</Button>
          </div>
        </div>
        <div className="flex-auto overflow-hidden">
          <VirtualList
            itemKey="carduuid"
            data={list}
            virtual
            itemHeight={134}
            height={size?.height}
            onScroll={onScroll}
          >
            {(item) => (
              <div key={item.carduuid} className="pb-4 pt-1">
                <div className="mb-2 flex items-center gap-2">
                  <img
                    src={`${process.env.REACT_APP_FILEPATH}${item.avatar}`}
                    alt=""
                    className="block h-6 w-6 overflow-hidden rounded"
                  ></img>
                  <div className="text-sm text-[#262626]">{item.name}</div>
                  <div className="text-[12px] leading-[18px] text-[#7F7F7F]">
                    {item.time_period}
                  </div>
                </div>
                <div className="mb-2 line-clamp-3 text-sm text-black">{item.content}</div>
                <div className="flex items-center gap-2">
                  <div className="rounded-sm bg-[#E1EFFE] px-1 text-[12px] leading-[18px] text-[#3491FA]">
                    {item.inquantity}
                    {item.inunit}
                  </div>
                  <div className="text-[12px] leading-[18px] text-[#7F7F7F]">
                    所属项目：{'项目A'}
                  </div>
                </div>
              </div>
            )}
          </VirtualList>
        </div>
      </div>
    </ConfigProvider>
  );
}

export default WorkLog;
