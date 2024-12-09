import { useBoolean, useControllableValue, useDebounce, useFocusWithin, useSetState } from 'ahooks';
import React, { forwardRef, ReactNode, useContext, useRef, useState } from 'react';
import { Icon } from '@ggyteams/teams-icon';
import { twMerge } from 'tailwind-merge';
import dayjs, { Dayjs } from 'dayjs';
import { App, Calendar, ConfigProvider, Input, PopoverProps, Spin, Tooltip } from 'antd';
import { Button } from '@nextui-org/react';
import { AllIconType } from '@ggyteams/teams-icon/dist/component/Icon/iconType';
import styles from './index.less';
import {
  CheckContext,
  CheckProvider,
  dateKeyJson,
  dateSelectList,
  getTimeString,
  groupSelectList,
  sortSelectList,
  useCheckUpdateAction,
  useInputChange,
} from './context';
import {
  CommonDrawer,
  CommonPopover,
  CommonPopoverRef,
  CommonSelectLine,
  DraggableSingleWrapper,
  DropWrapper,
  ResizePanelGroupWrapper,
  ResizePanelWrapper,
  useCommonPopoverRef,
  VirtualScrollList,
} from './components';
import { StandardProps } from 'ahooks/lib/useControllableValue';
import { postBoardUserList, postProjectList } from 'src/services/checkList';
import { PanelResizeHandle } from 'react-resizable-panels';
import { TextAreaRef } from 'antd/es/input/TextArea';
import { DragUpdate, DropResult } from 'react-beautiful-dnd';
import { isNumber } from 'lodash';

const StatusIcon = ({
  priority,
  // isDone,
  id,
  statusName,
  isDetail,
}: Partial<API.postBoardCardAllByUserModel> & { isDetail?: boolean }) => {
  const isDone = statusName === '已解决';
  const { update } = useContext(CheckContext);
  const [loading, { setTrue, setFalse }] = useBoolean(false);

  const onFinal = () => {
    if (isDetail) {
      setFalse();
      return;
    }

    const timeId = setTimeout(() => {
      setFalse();
      clearTimeout(timeId);
    }, 500);
  };

  const onUpdateStatus = async () => {
    if (loading) return;
    setTrue();
    try {
      await update({ id, statusName: isDone ? '重新打开' : '已解决' });
    } catch {
    } finally {
      onFinal();
    }
  };

  const getType = (): AllIconType => {
    if (isDetail) {
      return isDone ? 'ListChecked' : 'ListUncheck';
    }
    if (isDone) {
      if (loading) return 'ListUncheck';
      return 'ListChecked';
    }
    if (loading) return 'ListChecked';
    return 'ListUncheck';
  };

  return (
    <Spin spinning={isDetail ? loading : false}>
      <div
        className="flex cursor-pointer items-center"
        onClick={(e) => {
          e.stopPropagation();
          onUpdateStatus();
        }}
      >
        <Icon
          // type={loading || isDone ? 'ListChecked' : 'ListUncheck'}
          // type={isDone ? 'ListChecked' : 'ListUncheck'}
          type={getType()}
          className={twMerge(
            ` flex-none`,
            isDone ? styles[`priority-done`] : styles[`priority-${priority}`],
          )}
          style={{ fontSize: 16 }}
        ></Icon>
      </div>
    </Spin>
  );
};

function CommonIconButton({
  onClick,
  type,
  iconClass,
  fontSize = 16,
  className,
  plus,
  // loading,
}: {
  onClick?: () => void;
  type: AllIconType;
  iconClass?: string;
  fontSize?: number;
  className?: string;
  plus?: ReactNode;
  loading?: boolean;
}) {
  return (
    <Button
      variant="light"
      className={twMerge(
        'h-6 w-6 min-w-fit select-none items-center rounded px-1 py-1 text-center outline-0 hover:bg-[#E5E5E5] active:bg-[#CCCCCC]',
        !!plus && 'h-auto w-auto',
        className,
      )}
      onPress={onClick}
    >
      <Icon
        type={type}
        style={{ fontSize: fontSize || 16 }}
        className={twMerge('text-[#595959]', iconClass)}
      ></Icon>
      {plus}
    </Button>
  );
}

type CommonIconButtonProps = Parameters<typeof CommonIconButton>[number];

function TooltipText({ text, children }: { text: string; children: ReactNode }) {
  return (
    <Tooltip title={text} arrow={false} trigger={'hover'}>
      <div className="">{children}</div>
    </Tooltip>
  );
}

function IconTooltip({
  text,
  button,
  baseButton,
}: {
  text: string;
  baseButton?: Omit<CommonIconButtonProps, 'type'>;
  button: CommonIconButtonProps;
}) {
  return (
    <TooltipText text={text}>
      <CommonIconButton {...baseButton} {...button}></CommonIconButton>
    </TooltipText>
  );
}

type IconTooltipProps = Parameters<typeof IconTooltip>[number];

function IconTooltipList({ list }: { list: IconTooltipProps[] }) {
  return (
    <div className="flex flex-nowrap justify-between py-2">
      {list.map((item) => (
        <IconTooltip
          key={item.button.type}
          baseButton={{ fontSize: 24, className: 'px-1 py-1 h-8 w-8' }}
          {...item}
        ></IconTooltip>
      ))}
    </div>
  );
}

const priorityList = [1, 2, 3, 4];
function PriorityIcon({
  value,
  text,
  onClick,
  className,
}: {
  value: number;
  text?: string;
  onClick?: (item: { value: number; text?: string }) => void;
  className?: string;
}) {
  return (
    <Button
      className={twMerge(
        'h-6 min-w-fit rounded-sm px-1 py-0.5 text-sm outline-none',
        styles[`priority-${value}-btn`],
        className,
      )}
      onPress={() => {
        onClick?.({ value, text });
      }}
    >
      {text || ` P${value}`}
    </Button>
  );
}

function CalendarSelect({
  onHide,
  manual,
  isHideSelect,
  ...props
}: Partial<StandardProps<Dayjs | undefined>> & {
  onHide: () => void;
  manual?: boolean;
  isHideSelect?: boolean;
}) {
  const [state, setState] = useControllableValue<Dayjs | undefined>(props);
  const onChangeDate = (date: Dayjs) => {
    setState(date);
    onHide();
  };
  const [value, setValue] = useState<Dayjs>(
    props.defaultValue ? dayjs(props.defaultValue) : dayjs(),
  );
  return (
    <>
      <Calendar
        defaultValue={state}
        onChange={(date) => {
          setValue(date);
        }}
        fullscreen={false}
        rootClassName={styles['check-calendar-select']}
        headerRender={({ value, onChange }) => (
          <>
            <div className=" text-xs leading-[40px] text-[#7F7F7F]">截止时间</div>
            {!manual && (
              <IconTooltipList
                list={[
                  {
                    text: '今天',
                    button: {
                      type: 'ListDay',
                      onClick: () => {
                        onChangeDate(dayjs());
                      },
                    },
                  },
                  {
                    text: '明天',
                    button: {
                      type: 'ListTomorrow',
                      onClick: () => {
                        onChangeDate(dayjs().add(1, 'day'));
                      },
                    },
                  },
                  {
                    text: '下周',
                    button: {
                      type: 'ListWeek',
                      onClick: () => {
                        onChangeDate(dayjs().add(7, 'day'));
                      },
                    },
                  },
                  {
                    text: '下月',
                    button: {
                      type: 'ListMonth',
                      onClick: () => {
                        onChangeDate(dayjs().add(30, 'day'));
                      },
                    },
                  },
                ]}
              ></IconTooltipList>
            )}
            <div className="flex flex-nowrap items-center justify-between py-2">
              <div className="flex gap-x-1">
                <CommonIconButton
                  type="CommonRightDouble"
                  iconClass="rotate-180"
                  onClick={() => {
                    const now = value.clone().subtract(1, 'year');
                    onChange(now);
                  }}
                ></CommonIconButton>
                <CommonIconButton
                  type="CommonRight"
                  iconClass="rotate-180"
                  onClick={() => {
                    const now = value.clone().subtract(1, 'month');
                    onChange(now);
                  }}
                ></CommonIconButton>
              </div>
              <div className="font-HarmonyOS-Medium text-sm text-black">
                {dayjs(value).format('YYYY-MM')}
              </div>
              <div className="flex gap-x-1">
                <CommonIconButton
                  type="CommonRight"
                  onClick={() => {
                    const now = value.clone().add(1, 'month');
                    onChange(now);
                  }}
                ></CommonIconButton>
                <CommonIconButton
                  type="CommonRightDouble"
                  onClick={() => {
                    const now = value.clone().add(1, 'year');
                    onChange(now);
                  }}
                ></CommonIconButton>
              </div>
            </div>
          </>
        )}
      ></Calendar>
      <div className="flex justify-stretch gap-x-2 pb-4 pt-2">
        <Button
          variant="bordered"
          className="h-8 w-full min-w-fit rounded border-1 border-solid border-[#A6A6A6] text-sm"
          onClick={() => {
            setState(undefined);
            onHide();
          }}
        >
          清除
        </Button>
        <Button
          className="h-8 w-full min-w-fit rounded bg-[#007AEB] text-sm text-white"
          onClick={() => {
            onChangeDate(value);
          }}
        >
          确定
        </Button>
      </div>
    </>
  );
}

const DatePickerPopover = forwardRef<
  CommonPopoverRef,
  {
    children: ReactNode;
    manual?: boolean;
    props?: Pick<
      PopoverProps,
      'trigger' | 'placement' | 'destroyTooltipOnHide' | 'getPopupContainer'
    >;
    isHideSelect?: boolean;
    onOpenChange?: (open: boolean) => void;
  } & Partial<StandardProps<Dayjs | undefined>>
>(({ children, onChange, value, manual, props, isHideSelect, onOpenChange }, ref) => {
  const { commonPopoverRef: datePopoverRef, onHide } = useCommonPopoverRef(ref);

  return (
    <CommonPopover
      ref={datePopoverRef}
      classNames={{ content: 'py-0' }}
      onOpenChange={onOpenChange}
      width={272}
      content={
        <div className="px-4">
          <CalendarSelect
            defaultValue={value}
            onChange={(v) => {
              onChange?.(v);
            }}
            onHide={onHide}
            manual={manual}
            isHideSelect={isHideSelect}
          ></CalendarSelect>
        </div>
      }
      props={props || { trigger: ['click'] }}
    >
      {children}
    </CommonPopover>
  );
});

const CheckItemPopover = forwardRef<
  CommonPopoverRef,
  { children: ReactNode } & Partial<API.postBoardCardAllByUserModel>
>(({ children, uuid, id }, ref) => {
  // const commonPopoverRef = useRef<CommonPopoverRef>(null);
  // const onHide = () => {
  //   commonPopoverRef.current.hide();
  // };

  const { commonPopoverRef, onHide } = useCommonPopoverRef(ref);
  const { statusList, deleteItem, update, isMobileLayout } = useContext(CheckContext);
  const [spinning, setSpinning] = useState<boolean>(false);
  const onDelete = async () => {
    setSpinning(true);
    try {
      await deleteItem({ uuid });
      onHide();
    } catch {
    } finally {
      setSpinning(false);
    }
  };

  const onUpdate = async (changeData: Partial<API.postBoardCardUpdateParams>) => {
    setSpinning(true);
    try {
      await update({ id, ...changeData });
      onHide();
    } catch {
    } finally {
      setSpinning(false);
    }
  };
  const onChangeDate = (date: Dayjs) => {
    onUpdate({ endedAt: date.format('YYYY-MM-DD') });
  };

  const datePopoverRef = useRef<CommonPopoverRef>(null);

  return (
    <CommonPopover
      ref={commonPopoverRef}
      props={{
        trigger: ['contextMenu'],
        placement: isMobileLayout ? 'bottom' : 'bottom',
        getPopupContainer: () => document.getElementById('check-list-parent'),
      }}
      content={
        <DatePickerPopover
          ref={datePopoverRef}
          props={{
            placement: isMobileLayout ? 'bottom' : 'rightTop',
            trigger: [],
            destroyTooltipOnHide: false,
          }}
          isHideSelect
          onChange={(e) => {
            if (e) onChangeDate(e);
          }}
          manual
        >
          <div className="py-1">
            <Spin spinning={spinning}>
              <div className="px-3">
                <div className=" text-xs leading-[36px]  text-[#7F7F7F] ">截止时间</div>

                <IconTooltipList
                  list={[
                    {
                      text: '今天',
                      button: {
                        type: 'ListDay',
                        onClick: () => {
                          onChangeDate(dayjs());
                        },
                      },
                    },
                    {
                      text: '明天',
                      button: {
                        type: 'ListTomorrow',
                        onClick: () => {
                          onChangeDate(dayjs().add(1, 'day'));
                        },
                      },
                    },
                    {
                      text: '下周',
                      button: {
                        type: 'ListWeek',
                        onClick: () => {
                          onChangeDate(dayjs().add(7, 'day'));
                        },
                      },
                    },
                    {
                      text: '自定义',
                      button: {
                        type: 'ListSystem',
                        onClick: () => {
                          datePopoverRef.current.toggle();
                          // onChangeDate(dayjs().add(30, 'day'));
                        },
                      },
                    },
                  ]}
                ></IconTooltipList>
                <div className=" text-xs leading-[36px] text-[#7F7F7F]">设置状态</div>
                <div className="flex items-center justify-between py-1.5">
                  {statusList.map((item) => (
                    <TooltipText text={item.title} key={item.id}>
                      <PriorityIcon
                        value={6}
                        key={item.id}
                        text={item.title[0]}
                        onClick={() => {
                          onUpdate({ statusName: item.title });
                        }}
                        className="w-6 hover:!bg-[#cacaca]"
                      ></PriorityIcon>
                    </TooltipText>
                  ))}
                </div>
                <div className=" text-xs leading-[36px] text-[#7F7F7F]">优先级</div>
                <div className="flex items-center justify-between py-1.5">
                  {priorityList.map((item) => (
                    <TooltipText text={`P${item}`} key={item}>
                      <PriorityIcon
                        value={item}
                        key={item}
                        onClick={() => {
                          onUpdate({ priority: item });
                        }}
                      ></PriorityIcon>
                    </TooltipText>
                  ))}
                </div>
              </div>
              <div
                className="group flex cursor-pointer items-center gap-x-2 border-0 !border-t border-solid border-[#E5E5E5] px-3 py-2 text-[#000000] hover:text-[#007AEB]"
                onClick={onDelete}
              >
                <Icon
                  type="CommonDelete"
                  style={{ fontSize: 16 }}
                  className="text-[#595959] group-hover:text-[#007AEB]"
                ></Icon>
                <div className="select-none text-sm text-inherit">删除</div>
              </div>
            </Spin>
          </div>
        </DatePickerPopover>
      }
      classNames={{ content: 'py-0' }}
    >
      {children}
    </CommonPopover>
  );
});
function CheckItem({
  onChose,
  isChosen,
  isDragging,
  draggable,
  ...item
}: API.postBoardCardAllByUserModel & {
  onChose: () => void;
  isChosen: boolean;
  isDragging?: boolean;
  draggable?: boolean;
}) {
  // const { isMobile } = useContext(CheckContext);
  const { priority, title, endedAt, statusName, id } = item;
  const isDone = statusName === '已解决';
  const commonPopoverRef = useRef<CommonPopoverRef>(null);

  const ref = useRef<HTMLDivElement>(null);
  const [date, isBeforeToday] = getTimeString(endedAt);

  return (
    <CheckItemPopover {...item} ref={commonPopoverRef}>
      <div
        ref={ref}
        onClick={onChose}
        className={twMerge(
          'group/check relative flex w-full cursor-pointer items-center justify-between gap-x-2 overflow-hidden rounded px-4 py-2.5  transition-colors hover:bg-[#F2F2F2]',
          isChosen && 'bg-primary-bg hover:bg-primary-bg',
          draggable && 'hover:bg-[#F2F2F2]',
          isDragging && 'bg-[#F2F2F2]',
          isDragging && styles['shadow'],
        )}
      >
        <div
          className={twMerge(
            'absolute left-1 top-4 flex opacity-0  transition-opacity',
            draggable && 'group-hover/check:opacity-100',
            isDragging && 'opacity-100',
          )}
        >
          <Icon type="CommonDrag" style={{ fontSize: 8 }} className="text-[#595959]"></Icon>
        </div>
        <div className="flex flex-auto items-center gap-x-2 overflow-hidden">
          <StatusIcon priority={priority} statusName={statusName} id={id}></StatusIcon>
          <div
            className={twMerge(
              'flex-auto select-none truncate text-sm',
              isDone && 'text-[#7F7F7F]',
              isDragging && 'text-black',
            )}
            title={title}
          >
            {title}
            {/* {item.sequence} */}
          </div>
        </div>
        {endedAt && (
          <div
            className={twMerge(
              'flex-none select-none text-xs leading-[18px] text-primary',
              isDone && 'text-[#7F7F7F]',
              isBeforeToday && 'text-[#EB4100]',
            )}
          >
            {date}
          </div>
        )}
      </div>
    </CheckItemPopover>
  );
}

function DragOverPlaceholder({ isShow, index }: { isShow: boolean; index?: number }) {
  return (
    <div
      className={twMerge(
        'pointer-events-none invisible absolute top-0 h-10 w-full rounded border border-solid border-primary bg-[#E5F1FD] opacity-0 transition-all',
        isShow && 'visible opacity-100',
      )}
      style={{ transform: `translate(0,${40 * index}px)` }}
    ></div>
  );
}

function CheckShowList({
  list,
  // draggable,
  status,
  isDropDisabled,
}: {
  list: API.postBoardCardAllByUserModel[];
  // draggable?: boolean;
  status?: Partial<API.postBoardPersonalModel['boardStatuslist'][number]>;
  isDropDisabled?: boolean;
}) {
  const { setChosenData, chosenData, changeDrawerOpen, draggable, dragOverData } =
    useContext(CheckContext);
  // console.log(list, draggable);
  const { onUpdate } = useCheckUpdateAction({});
  if (!list?.length) return <></>;
  if (draggable && !!status?.id) {
    return (
      <div className="relative">
        <DraggableSingleWrapper
          isDropDisabled={isDropDisabled}
          itemKey="id"
          list={list}
          render={(item, { isDragging, index }) => (
            <CheckItem
              {...item}
              key={item.id}
              onChose={() => {
                setChosenData(item);
                changeDrawerOpen(true);
              }}
              isChosen={item.id === chosenData.id}
              isDragging={isDragging}
              draggable
            ></CheckItem>
          )}
          id={String(status!.id)}
          onChange={(...[{ id }, { sequence }, , index]) => {
            if (index === list.length - 1) {
              onUpdate({ id, sequence: sequence + 1 });
            } else {
              onUpdate({ id, sequence });
            }
          }}
        ></DraggableSingleWrapper>
        <DragOverPlaceholder
          isShow={
            dragOverData.isDragging &&
            dragOverData.statusId === String(status.id) &&
            isNumber(dragOverData.index)
          }
          index={dragOverData.index}
        ></DragOverPlaceholder>
      </div>
    );
  }
  return (
    <>
      {list.map((item) => (
        <CheckItem
          {...item}
          key={item.id}
          onChose={() => {
            setChosenData(item);
            changeDrawerOpen(true);
          }}
          isChosen={item.id === chosenData.id}
        ></CheckItem>
      ))}
    </>
  );
}

// const timeSelectList = [
//   {
//     name: '所有',
//     key: 'all',
//   },
//   {
//     name: '今天',
//     key: 'today',
//   },
//   { name: '昨天', key: 'yesterday' },
//   { name: '近七天', key: 'week' },
// ];

function TimeSelectPopover({ isAll, children }: { isAll?: boolean; children: ReactNode }) {
  const { dateKey, onChangeFilterKey } = useContext(CheckContext);
  const commonPopoverRef = useRef<CommonPopoverRef>(null);
  if (!isAll) return children;
  return (
    <CommonPopover
      props={{ trigger: ['click'], placement: 'bottomLeft' }}
      width={120}
      ref={commonPopoverRef}
      content={
        <>
          {dateSelectList.map(([key, name]) => (
            <CommonSelectLine
              key={key}
              isChecked={dateKey === key}
              onChosen={() => {
                onChangeFilterKey('date', key);
                commonPopoverRef.current.hide();
              }}
            >
              {name}
            </CommonSelectLine>
          ))}
        </>
      }
    >
      {children}
    </CommonPopover>
  );
}

function FilterSettingPopover({ children }: { children: ReactNode }) {
  const commonPopoverRef = useRef<CommonPopoverRef>(null);
  const secondCommonPopoverRef = useRef<CommonPopoverRef>(null);
  const { onChangeToggleTabList, onChangeFilterKey, sortKey, groupKey, toggleTabList } =
    useContext(CheckContext);
  const [showType, setShowType] = useState<'' | 'sort' | 'group'>('');
  const onHide = () => {
    setShowType('');
    secondCommonPopoverRef.current.hide();
    commonPopoverRef.current.hide();
  };
  return (
    <CommonPopover
      ref={commonPopoverRef}
      props={{ trigger: ['click'], placement: 'bottomRight' }}
      classNames={{ content: 'py-0' }}
      width="fit-content"
      content={
        <CommonPopover
          ref={secondCommonPopoverRef}
          props={{ trigger: [], placement: 'rightTop' }}
          width="fit-content"
          content={
            <div className="w-[136px]">
              {showType === 'sort' && (
                <div className="">
                  {sortSelectList.map(([key, name]) => (
                    <CommonSelectLine
                      onChosen={() => {
                        onChangeFilterKey('sort', key);
                        onHide();
                      }}
                      isChecked={sortKey === key}
                      key={key}
                    >
                      {name}
                    </CommonSelectLine>
                  ))}
                </div>
              )}
              {showType === 'group' && (
                <div className="">
                  {groupSelectList.map(([key, name]) => (
                    <CommonSelectLine
                      onChosen={() => {
                        onChangeFilterKey('group', key);
                        onHide();
                      }}
                      isChecked={groupKey === key}
                      key={key}
                    >
                      {name}
                    </CommonSelectLine>
                  ))}
                </div>
              )}
            </div>
          }
        >
          <div className="">
            <div
              className={twMerge(
                'w-[136px] border-0 border-solid border-[#E5E5E5] py-1',
                // !!showType && '!border-r-1',
              )}
            >
              <CommonSelectLine
                onChosen={() => {
                  onChangeToggleTabList('已解决');
                  onHide();
                }}
                isChecked={toggleTabList.includes('已解决')}
              >
                隐藏已解决
              </CommonSelectLine>
              <CommonSelectLine
                onChosen={() => {
                  setShowType('group');
                  secondCommonPopoverRef.current.show();
                }}
                wrapperClassName={showType === 'group' && 'bg-[#CCE4FB]'}
              >
                <div className="flex items-center justify-between">
                  <div className="">分组</div>
                  <Icon
                    type="CommonRight"
                    style={{ fontSize: 16 }}
                    className="flex-none text-[#595959]"
                  ></Icon>
                </div>
              </CommonSelectLine>
              <CommonSelectLine
                onChosen={() => {
                  setShowType('sort');
                  secondCommonPopoverRef.current.show();
                }}
                wrapperClassName={showType === 'sort' && 'bg-[#CCE4FB]'}
              >
                <div className="flex items-center justify-between">
                  <div className="">排序</div>
                  <Icon
                    type="CommonRight"
                    style={{ fontSize: 16 }}
                    className="flex-none text-[#595959]"
                  ></Icon>
                </div>
              </CommonSelectLine>
            </div>
            {/* {showType === 'sort' && (
              <div className="w-[136px] py-1">
                {sortSelectList.map(([key, name]) => (
                  <CommonSelectLine
                    onChosen={() => {
                      onChangeFilterKey('sort', key);
                      onHide();
                    }}
                    isChecked={sortKey === key}
                    key={key}
                  >
                    {name}
                  </CommonSelectLine>
                ))}
              </div>
            )}
            {showType === 'group' && (
              <div className="w-[136px] py-1">
                {groupSelectList.map(([key, name]) => (
                  <CommonSelectLine
                    onChosen={() => {
                      onChangeFilterKey('group', key);
                      onHide();
                    }}
                    isChecked={groupKey === key}
                    key={key}
                  >
                    {name}
                  </CommonSelectLine>
                ))}
              </div>
            )} */}
          </div>
        </CommonPopover>
      }
    >
      {children}
    </CommonPopover>
  );
}

function StatusHeader({
  title,
  isAll,
  className,
  onClick,
  isHide,
}: Partial<
  API.postBoardPersonalModel['boardStatuslist'][number] & {
    isAll?: boolean;
    className: string;
    onClick: () => void;
    isHide?: boolean;
  }
>) {
  const { dateKey } = useContext(CheckContext);
  return (
    <div
      className={twMerge(
        'group/statusHeader flex cursor-pointer items-center justify-between',
        isAll ? 'py-2 ' : 'px-2 py-2.5',
        className,
      )}
      onClick={onClick}
    >
      <TimeSelectPopover isAll={isAll}>
        <CommonIconButton
          onClick={onClick}
          className={twMerge('py-0.5', !isAll && 'hover:!bg-white active:!bg-white')}
          type="CommonDownTriangle"
          iconClass={twMerge(
            'text-[#595959] transition-transform',
            isHide && '-rotate-90',
            !isAll && 'group-hover/statusHeader:text-[#AEAEAE]',
          )}
          plus={
            <div
              className={twMerge(
                'text-sm text-[#595959]',
                isAll && 'font-HarmonyOS-Bold text-base text-black ',
              )}
            >
              {isAll ? dateKeyJson[dateKey] : title}
            </div>
          }
        ></CommonIconButton>
      </TimeSelectPopover>
      {isAll && (
        <FilterSettingPopover>
          <CommonIconButton type="CommonSetting"></CommonIconButton>
        </FilterSettingPopover>
      )}
    </div>
  );
}

function StatusItem({
  status,
  list,
  isAll,
  classNames,
}: {
  status: API.postBoardPersonalModel['boardStatuslist'][number];
  list: API.postBoardCardAllByUserModel[];
  isAll?: boolean;
  classNames?: { header?: string; wrapper?: string };
}) {
  const { onChangeHideTabList, hideTabList } = useContext(CheckContext);
  const onHeaderClick = () => {
    if (isAll || !status?.title) return;
    onChangeHideTabList(status.title);
  };
  const isHide = hideTabList.includes(status?.title);
  if (!status?.title) return <></>;

  return (
    <div>
      <StatusHeader
        {...status}
        onClick={onHeaderClick}
        isAll={isAll}
        className={classNames?.header}
        isHide={isHide}
      ></StatusHeader>
      <div
        className={twMerge(
          'transition-all',
          classNames?.wrapper,
          isHide ? 'overflow-hidden opacity-0' : 'opacity-1',
        )}
        style={{ maxHeight: isHide ? 0 : 40 * (list?.length || 1) }}
      >
        <CheckShowList list={list} status={status}></CheckShowList>
      </div>
    </div>
  );
}

function StatusShowList() {
  const { statusList, list } = useContext(CheckContext);
  return (
    <>
      {statusList.map((status) => (
        <StatusItem
          key={status.id}
          status={status}
          list={list.filter((item) => item.statusName === status.title)}
        ></StatusItem>
      ))}
    </>
  );
}

function PrioritySelect({
  value,
  onChange,
  onOpenChange,
}: {
  value?: number;
  onChange: (v: number) => void;
  onOpenChange?: (open: boolean) => void;
}) {
  const commonPopoverRef = useRef<CommonPopoverRef>(null);
  const onChose = (v: number) => {
    onChange(v);
    commonPopoverRef.current.hide();
  };
  return (
    <CommonPopover
      ref={commonPopoverRef}
      onOpenChange={onOpenChange}
      props={{
        trigger: ['click'],
        placement: 'bottomRight',
      }}
      width={110}
      content={
        <div className="">
          {priorityList.map((item) => (
            <div
              key={item}
              className="flex cursor-pointer items-center justify-between gap-x-2 px-3 py-2 hover:bg-[#F2F2F2]"
              onClick={() => {
                onChose(item);
              }}
            >
              <div className="flex items-center gap-x-2">
                <Icon
                  type="ListFireShow"
                  className={twMerge(styles[`priority-${item}`])}
                  style={{ fontSize: 16 }}
                ></Icon>
                <div className="text-sm text-black">P{item}</div>
              </div>
              <div className="flex-none">
                {item === value && (
                  <Icon
                    type="CommonCheck"
                    style={{ fontSize: 24 }}
                    className="text-[#007AEB]"
                  ></Icon>
                )}
              </div>
            </div>
          ))}
        </div>
      }
    >
      <div>
        {value ? (
          <PriorityIcon
            value={value}
            onClick={() => {
              commonPopoverRef.current.show();
            }}
          ></PriorityIcon>
        ) : (
          <CommonIconButton
            type="ListFireBlank"
            iconClass="text-[#646464]"
            onClick={() => {
              commonPopoverRef.current.show();
            }}
          ></CommonIconButton>
        )}
      </div>
    </CommonPopover>
  );
}

function DatePickerPopoverMain({
  date,
  onChange,
  onOpenChange,
}: {
  date?: string;
  onChange: (date: string) => void;
  onOpenChange?: (open: boolean) => void;
}) {
  const [dateString, isBeforeToday] = getTimeString(date);
  return (
    <DatePickerPopover
      value={date ? dayjs(date) : dayjs()}
      onChange={(v) => {
        onChange(!v ? '' : v.format('YYYY-MM-DD'));
      }}
      props={{ trigger: ['click'] }}
      onOpenChange={onOpenChange}
    >
      <CommonIconButton
        type="CommonDate"
        iconClass={twMerge(
          'text-[#646464]',
          !!date && 'text-[#007AEB] ',
          isBeforeToday && 'text-[#EB4100]',
        )}
        className={twMerge(
          'px-2',
          !!dateString && 'flex h-auto w-auto items-center px-2 py-0.5 ',
          !!dateString && !isBeforeToday && 'hover:!bg-[#CCE4FB] active:!bg-[#99C9F7]',
        )}
        plus={
          !!date && (
            <div
              className={twMerge(
                'select-none text-sm text-[#007AEB]',
                isBeforeToday && 'text-[#EB4100]',
              )}
            >
              {dateString}
            </div>
          )
        }
      ></CommonIconButton>
    </DatePickerPopover>
  );
}

function AddCheckInput() {
  const { add, dateKey } = useContext(CheckContext);
  const [data, setData] = useSetState<{ title?: string; endedAt?: string; priority?: number }>({});
  const [loading, { setTrue, setFalse }] = useBoolean(false);

  const onAdd = async () => {
    if (!data.title) return;
    setTrue();
    try {
      const endedAt =
        data.endedAt ||
        (dateKey === 'all'
          ? undefined
          : dayjs().add({ today: 0, tomorrow: 1, week: 7 }[dateKey], 'day').format('YYYY-MM-DD'));
      await add({ ...data, priority: data.priority || 4, endedAt });
      setData({ title: undefined, endedAt: undefined, priority: undefined });
    } catch {
    } finally {
      setFalse();
    }
  };
  // const inputRef = useRef<InputRef>(null);
  const inputWrapperRef = useRef<HTMLDivElement>(null);

  // const [focused, setFocused] = useState<boolean>(false);

  // console.log(inputRef.current);

  const isFocusWithIn = useFocusWithin(inputWrapperRef);
  // console.log(isFocusWithIn);
  const [dateOpen, setDateOpen] = useState<boolean>(false);
  const [priorityOpen, setPriorityOpen] = useState<boolean>(false);
  // console.log({ isFocusWithIn, dateOpen, priorityOpen });

  return (
    <Spin spinning={loading} wrapperClassName={styles['add-input-wrapper']}>
      <div ref={inputWrapperRef}>
        <Input
          variant="filled"
          placeholder="添加事项，回车创建"
          prefix={
            <Icon type="CommonAdd" style={{ fontSize: 16 }} className="text-[#AEAEAE]"></Icon>
          }
          classNames={{
            input: 'text-sm text-black',
            prefix: 'h-4 !mr-0',
          }}
          rootClassName={twMerge('pr-2 pl-0 py-2 rounded flex items-center gap-x-2 mb-1')}
          suffix={
            <div
              className={twMerge(
                'invisible flex h-6 items-center gap-x-2 opacity-0',
                (isFocusWithIn || dateOpen || priorityOpen || data.endedAt || data.priority) &&
                  'visible opacity-100',
              )}
            >
              <DatePickerPopoverMain
                date={data.endedAt}
                onChange={(endedAt) => {
                  setData({ endedAt });
                }}
                onOpenChange={setDateOpen}
              ></DatePickerPopoverMain>
              <PrioritySelect
                value={data.priority}
                onChange={(v) => {
                  setData({ priority: v });
                }}
                onOpenChange={(o: boolean) => {
                  // if (o && !isFocusWithIn) {
                  //   return;
                  // }
                  setPriorityOpen(o);
                }}
              ></PrioritySelect>
            </div>
          }
          value={data.title}
          onChange={(e) => {
            setData({ title: e.currentTarget.value });
          }}
          onPressEnter={onAdd}
        ></Input>
      </div>
    </Spin>
  );
}

function sliceText(text: string, num: number) {
  if (text.length > num) {
    return `${text.slice(0, num)}...`;
  }
  return text;
}

function ChosenProject() {
  const { chosenData } = useContext(CheckContext);
  const commonPopoverRef = useRef<CommonPopoverRef>(null);
  const { onUpdate, spinning } = useCheckUpdateAction(chosenData, () => {
    commonPopoverRef.current.hide();
  });
  return (
    <CommonPopover
      props={{ trigger: ['click'], placement: 'topLeft', destroyTooltipOnHide: false }}
      ref={commonPopoverRef}
      content={
        <VirtualScrollList
          spinning={spinning}
          getList={postProjectList}
          itemKey="project_taskid"
          placeholder="搜索项目"
          itemHeight={36}
          height={36 * 4}
        >
          {({ project_taskid, project_name }) => {
            const id = Number(project_taskid);
            return (
              <div
                className="flex h-9 cursor-pointer items-center justify-between gap-x-2 px-3"
                key={project_taskid}
                onClick={() => {
                  if (!id) return;
                  if (id === chosenData.taskid) {
                    commonPopoverRef.current.hide();
                    return;
                  }
                  onUpdate({ taskid: id });
                }}
              >
                <div
                  className="flex-auto select-none truncate text-sm text-black"
                  title={project_name}
                >
                  {project_name}
                </div>
                {chosenData.taskid === id && (
                  <Icon
                    type="CommonCheck"
                    className="text-[#007AEB]"
                    style={{ fontSize: 24 }}
                  ></Icon>
                )}
              </div>
            );
          }}
        </VirtualScrollList>
      }
    >
      <CommonIconButton
        type={'ListProject'}
        className="h-6  px-2 py-0"
        plus={
          <div
            className={twMerge('text-sm text-[#A6A6A6]', !!chosenData.project_name && 'text-black')}
          >
            {sliceText(chosenData.project_name, 5) || '选择所属项目'}
          </div>
        }
      ></CommonIconButton>
    </CommonPopover>
  );
}

function UserList({ onChangeUser }: { onChangeUser: (id: number) => void }) {
  const { chosenData } = useContext(CheckContext);
  const list = chosenData.accept_users_info?.filter((item) => !!item.userid) || [];
  if (!list?.length) return <div className="text-sm text-[#A6A6A6]">选择执行人</div>;
  return (
    <div className="flex  flex-nowrap items-center gap-x-1">
      {list.map((item) => (
        <div
          className="flex flex-nowrap items-center gap-x-1 rounded-sm bg-[#E5E5E5] px-1"
          key={item.userid}
        >
          <div className="text-nowrap text-xs leading-[18px]">{item.name}</div>
          <div
            className="flex h-4 items-center rounded-sm hover:bg-[#CCCCCC]"
            onClick={(e) => {
              e.stopPropagation();
              onChangeUser(item.userid);
            }}
          >
            <Icon
              type="CommonCloseSmall"
              className="text-[#646464]"
              style={{ fontSize: 16 }}
            ></Icon>
          </div>
        </div>
      ))}
    </div>
  );
}

function ChosenUser() {
  const { chosenData } = useContext(CheckContext);
  const chosenList = chosenData.accept_users?.split(',')?.map((item) => Number(item)) || [];

  const commonPopoverRef = useRef<CommonPopoverRef>(null);
  const { onUpdate, spinning } = useCheckUpdateAction(chosenData, () => {
    // commonPopoverRef.current.hide();
  });

  const onUpdateUser = (id: number) => {
    // const id = String(user_id);
    if (chosenList.includes(id)) {
      onUpdate({
        accept_users: chosenList
          .filter((item) => item !== id)
          .filter((item) => !!item)
          .join(','),
      });
    } else {
      onUpdate({ accept_users: [...chosenList, id].filter((item) => !!item).join(',') });
    }
  };

  const canSelect = chosenList.length < 5;

  return (
    <CommonPopover
      props={{ trigger: ['click'], placement: 'topLeft', destroyTooltipOnHide: false }}
      ref={commonPopoverRef}
      content={
        <VirtualScrollList
          getList={postBoardUserList}
          itemKey="user_id"
          placeholder="搜索人员"
          itemHeight={36}
          height={36 * 4}
          spinning={spinning}
          chosenList={
            chosenData.accept_users_info?.map((item) => ({
              avatar: item.avatar,
              name: item.name,
              user_id: item.userid,
            })) || []
          }
          chosenKeyList={chosenList || []}
        >
          {({ user_id, name, avatar }) => {
            const isSelected = chosenList.includes(user_id!);

            return (
              <div
                className={twMerge(
                  'flex h-9 cursor-pointer items-center justify-between gap-x-2 px-3',
                  !isSelected && !canSelect && ' opacity-30',
                )}
                key={user_id}
                onClick={() => {
                  if (!isSelected && !canSelect) return;
                  onUpdateUser(user_id);
                }}
              >
                <img
                  src={`${process.env.REACT_APP_FILEPATH}${avatar}`}
                  className="block h-4 w-4 flex-none select-none rounded-sm"
                  alt=""
                ></img>
                <div className="flex-auto select-none truncate text-sm text-black">{name}</div>
                {isSelected && (
                  <Icon
                    type="CommonCheck"
                    className="text-[#007AEB]"
                    style={{ fontSize: 24 }}
                  ></Icon>
                )}
              </div>
            );
          }}
        </VirtualScrollList>
      }
    >
      <div className="max-w-full overflow-hidden">
        <CommonIconButton
          type={'ListUser'}
          className="h-6 w-full justify-start px-2 py-0"
          plus={
            <UserList
              onChangeUser={(id) => {
                commonPopoverRef.current.hide();
                onUpdateUser(id);
              }}
            ></UserList>
          }
          loading={spinning}
          onClick={() => {
            commonPopoverRef.current.show();
          }}
        ></CommonIconButton>
      </div>
    </CommonPopover>
  );
}

function CheckDetail() {
  const { chosenData, isMobileLayout, changeDrawerOpen } = useContext(CheckContext);
  const { onUpdate } = useCheckUpdateAction(chosenData);

  const { value: title, onChange: onChangeTitle } = useInputChange(chosenData.title);
  const { value: description, onChange: onChangeDescription } = useInputChange(
    chosenData.description,
  );

  const descriptionInputRef = useRef<TextAreaRef>(null);
  // const scrollRef = useScrollElement();

  if (!chosenData?.id) return <></>;
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-lg bg-white  pb-2">
      <div className="flex flex-none items-center justify-between gap-x-2 px-4 py-3">
        {isMobileLayout && (
          <div
            className="flex h-4 flex-none cursor-pointer items-center"
            onClick={() => {
              changeDrawerOpen(false);
            }}
          >
            <Icon type="CommonLeft" className="text-[#595959]" style={{ fontSize: 16 }}></Icon>
          </div>
        )}
        <div className="flex flex-auto items-center gap-x-3">
          <StatusIcon
            priority={chosenData.priority}
            statusName={chosenData.statusName}
            id={chosenData.id}
            isDetail
          ></StatusIcon>
          <div className="h-4 w-[1px] bg-[#D8D8D8]"></div>

          <DatePickerPopoverMain
            date={chosenData.endedAt}
            onChange={(endedAt) => {
              onUpdate({ endedAt, id: chosenData.id });
            }}
          ></DatePickerPopoverMain>
        </div>
        <div className="flex flex-none items-center">
          <PrioritySelect
            value={chosenData.priority}
            onChange={(priority) => {
              onUpdate({ priority, id: chosenData.id });
            }}
          ></PrioritySelect>
        </div>
      </div>
      <div className="flex-none px-4">
        <Input.TextArea
          variant={'borderless'}
          value={title}
          // autoSize={{ maxRows: 2 }}
          autoSize
          classNames={{
            textarea:
              'p-0 text-base text-black font-HarmonyOS-Bold !leading-6 !min-h-6 rounded-none ',
          }}
          onChange={(e) => {
            onChangeTitle(e.currentTarget.value);
          }}
          placeholder="请输入标题"
          status={!title ? 'error' : ''}
          maxLength={200}
          onBlur={() => {
            if (!title || title === chosenData.title) return;
            onUpdate({ id: chosenData.id, title });
          }}
        ></Input.TextArea>
      </div>

      <div
        className="flex-auto  overflow-hidden pt-2"
        onClick={() => {
          descriptionInputRef.current?.focus();
        }}
      >
        <div
          className={twMerge('h-full w-full  pl-4 pr-4 hover:pr-2.5', styles['withScroll'])}
          // ref={scrollRef}
        >
          <Input.TextArea
            variant={'borderless'}
            value={description}
            classNames={{
              textarea: twMerge(
                '!min-h-full !p-0 text-sm text-black  !leading-[18px] !min-h-6  rounded-none',
                // styles['descriptionInput'],
              ),
            }}
            ref={descriptionInputRef}
            onChange={(e) => {
              onChangeDescription(e.currentTarget.value);
            }}
            placeholder="请输入描述"
            // status={!description ? 'error' : ''}
            onBlur={() => {
              if (!description || description === chosenData.description) return;
              onUpdate({ id: chosenData.id, description });
            }}
            autoSize
            maxLength={1000}
          ></Input.TextArea>
        </div>
      </div>
      <div className="flex w-full flex-none items-center gap-x-4 overflow-hidden px-4 pt-3">
        <div className="flex-none">
          <ChosenProject></ChosenProject>
        </div>
        <div className="flex-auto overflow-hidden">
          <ChosenUser></ChosenUser>
        </div>
      </div>
    </div>
  );
}

function CheckDetailWrapper({
  children,
  ...sizes
}: {
  children: ReactNode;
  minSize: number;
  maxSize: number;
  defaultSize?: number;
}) {
  const { isMobileLayout, drawerOpen, chosenData } = useContext(CheckContext);
  if (!isMobileLayout) {
    if (!chosenData.id) {
      return (
        <ResizePanelWrapper {...sizes}>
          <div className="flex h-full flex-auto items-center justify-center overflow-hidden rounded-lg">
            <div className="">
              <Icon type="CommonEmotionBlankColor" style={{ fontSize: 120 }}></Icon>
              <div className="text-sm text-[#7F7F7F]">请选择待办事项～</div>
            </div>
          </div>
        </ResizePanelWrapper>
      );
    }
    return (
      <ResizePanelWrapper>
        <div className="flex h-full flex-auto overflow-hidden rounded-lg">{children}</div>
      </ResizePanelWrapper>
    );
  }
  return (
    <CommonDrawer
      drawerProps={{
        open: drawerOpen,
        width: '100%',
        autoFocus: false,
      }}
    >
      {children}
    </CommonDrawer>
  );
}

function CheckListProviderContent() {
  const { loading, list, statusList, isMobileLayout, groupKey, width, onDragOverDataChange } =
    useContext(CheckContext);
  const debouncedValue = useDebounce((width > 1009 ? 1009 : width) - 16, { wait: 500 });
  // useScrollGlobal();
  // const scrollRef = useScrollElement();

  const { onUpdate } = useCheckUpdateAction({});

  const onDropChange = ({
    source: { droppableId, index: sourceIndex },
    destination: { droppableId: destinationId, index: destinationIndex },
    combine,
    draggableId,
    type,
  }: DropResult) => {
    console.log({ sourceIndex, destinationIndex });

    const destinationStatus = statusList.find((item) => String(item.id) === destinationId);
    if (!destinationStatus) {
      if (!combine) {
        const cList = list.filter((item) => item.statusName !== '已解决');
        const { sequence } = cList[destinationIndex];
        onUpdate({
          id: Number(draggableId),
          sequence: destinationIndex === cList.length - 1 ? sequence + 1 : sequence,
        });
        return;
      }
      return;
    }

    const destinationList = list.filter((item) => item.statusName === destinationStatus.title);
    console.log({ sourceIndex, destinationIndex, droppableId, destinationId, destinationList });
    // 如果是不同的区域互相拖拽
    if (destinationId !== droppableId) {
      const { sequence } =
        destinationList[
          destinationIndex === destinationList.length
            ? destinationList.length - 1
            : destinationIndex
        ];

      onUpdate({
        id: Number(draggableId),
        sequence: destinationIndex === destinationList.length ? sequence + 1 : sequence,
        statusName: destinationStatus.title,
      });
      return;
    }
    // 脑子不太好了，只要判断是否是第一个，第一个就直接拿原来的第一个的sequence，不是的话，就拿该index的sequence+1
    if (!destinationIndex) {
      const { sequence } = destinationList[0];
      onUpdate({
        id: Number(draggableId),
        sequence: sequence,
        statusName: destinationStatus.title,
      });
      return;
    }
    const isUp = sourceIndex > destinationIndex;
    const index = isUp ? destinationIndex - 1 : destinationIndex;
    // console.log(sourceIndex < destinationIndex ? destinationIndex - 1 : destinationIndex, index);
    const { sequence } = destinationList[index];
    onUpdate({
      id: Number(draggableId),
      sequence: sequence + 1,
      statusName: destinationStatus.title,
    });

    // if (sourceIndex < destinationIndex) {
    // }
  };

  const onDragUpdate = (update?: DragUpdate) => {
    if (update) {
      const { destination } = update;
      onDragOverDataChange(true, destination?.droppableId, destination?.index);
    } else {
      onDragOverDataChange(false, undefined, undefined);
    }
  };
  return (
    <Spin spinning={loading}>
      <div
        className={twMerge(
          '   font-HarmonyOS-Regular h-screen   w-screen bg-[#F9F9FA]',
          styles['check-list'],
        )}
      >
        <div
          className={twMerge(
            'h-screen  overflow-hidden',
            isMobileLayout ? 'w-screen' : 'mx-auto  max-w-[1009px]   gap-x-2  p-2',
          )}
          id="check-list-parent"
        >
          <ResizePanelGroupWrapper noResizeAble={isMobileLayout}>
            <ResizePanelWrapper
              noResizeAble={isMobileLayout}
              defaultSize={(323 / debouncedValue) * 100}
              minSize={(323 / debouncedValue) * 100}
              maxSize={(645 / debouncedValue) * 100}
            >
              <div
                className={twMerge(
                  'relative flex  h-full w-full flex-none  flex-col overflow-hidden    rounded-lg bg-white py-1',
                )}
              >
                <div className="flex-none bg-white px-3">
                  <StatusHeader isAll title={'所有'}></StatusHeader>
                  <AddCheckInput></AddCheckInput>
                </div>
                <div className="flex-auto overflow-hidden">
                  <div
                    className={twMerge(
                      'h-full w-full  pl-3 pr-3 hover:pr-1.5',
                      styles['withScroll'],
                    )}
                    // ref={scrollRef}
                  >
                    <DropWrapper onChange={onDropChange} onDragUpdate={onDragUpdate}>
                      {groupKey === 'default' && (
                        <>
                          <CheckShowList
                            list={list.filter((item) => item.statusName !== '已解决')}
                            status={{ id: -1 }}
                            isDropDisabled
                          ></CheckShowList>
                          <StatusItem
                            status={statusList.find((item) => item.title === '已解决')}
                            list={list.filter((item) => item.statusName === '已解决')}
                          ></StatusItem>
                        </>
                      )}
                      {groupKey === 'status' && <StatusShowList></StatusShowList>}
                    </DropWrapper>
                  </div>
                </div>
              </div>
            </ResizePanelWrapper>
            {!isMobileLayout && (
              <PanelResizeHandle
                className="w-2"
                // className="w-2 rounded-lg data-[resize-handle-state=drag]:bg-[#F2F2F2] data-[resize-handle-state=hover]:bg-[#F2F2F2]"
              />
            )}
            <CheckDetailWrapper
              defaultSize={(645 / debouncedValue) * 100}
              minSize={(323 / debouncedValue) * 100}
              maxSize={(645 / debouncedValue) * 100}
            >
              <CheckDetail></CheckDetail>
            </CheckDetailWrapper>
          </ResizePanelGroupWrapper>
        </div>
      </div>
    </Spin>
  );
}

function CheckList() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#007AEB',
        },
      }}
    >
      <App>
        <CheckProvider>
          <CheckListProviderContent></CheckListProviderContent>
        </CheckProvider>
      </App>
    </ConfigProvider>
  );
}
export default CheckList;
