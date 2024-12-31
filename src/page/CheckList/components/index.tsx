import { Popover, PopoverProps, Spin, Input, Drawer, DrawerProps } from 'antd';
import React, {
  forwardRef,
  Key,
  ReactNode,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { twMerge } from 'tailwind-merge';
import VirtualList, { ListProps } from 'rc-virtual-list';
import { useDebounceFn, useRequest } from 'ahooks';
import { Icon } from '@ggyteams/teams-icon';
import { PanelGroup, Panel, type PanelProps } from 'react-resizable-panels';
// TODO: 后面换掉这个拖拽不维护了不支持react最新版本
import {
  DragDropContext,
  Droppable,
  Draggable,
  type OnDragEndResponder,
  DropResult,
  DragUpdate,
} from 'react-beautiful-dnd';

export function DropWrapper({
  children,
  onChange,
  onDragUpdate,
}: {
  children: ReactNode;
  onChange: (data: DropResult) => void;
  onDragUpdate?: (update?: DragUpdate) => void;
}) {
  const onDragEnd: OnDragEndResponder = (result) => {
    console.log({ result });
    onDragUpdate();
    const { destination, source } = result;
    if (!destination) return;
    if (destination.index === source.index && destination.droppableId === source.droppableId)
      return;
    // console.log({ destination, source });
    onChange(result);
    // onChange(list[source.index], list[destination.index], source.index, destination.index);
  };
  return (
    // @ts-ignore
    <DragDropContext onDragEnd={onDragEnd} onDragUpdate={onDragUpdate}>
      {/* @ts-ignore */}
      {children}
    </DragDropContext>
  );
}

export function DraggableSingleWrapper<T>({
  list,
  id,
  itemKey,
  render,
  onChange,
  isDropDisabled,
}: {
  list: T[];
  id: string;
  itemKey: keyof T;
  render: (item: T, option: { isDragging: boolean; index: number }) => ReactNode;
  onChange?: (source: T, target: T, sourceIndex: number, targetIndex: number) => void;
  isDropDisabled?: boolean;
}) {
  // const onDragEnd: OnDragEndResponder = ({ destination, source }) => {
  //   if (!destination) return;
  //   if (destination.index === source.index) return;
  //   console.log({ destination, source });
  //   onChange(list[source.index], list[destination.index], source.index, destination.index);
  // };
  return (
    // @ts-ignore
    <Droppable droppableId={id} isDropDisabled={isDropDisabled}>
      {(dropProvided, dropSnapshot) => {
        // console.log(dropSnapshot);
        return (
          <div
            ref={dropProvided.innerRef}
            {...dropProvided.droppableProps}
            className="data-[rbd-placeholder-context-id]:rounded data-[rbd-placeholder-context-id]:border data-[rbd-placeholder-context-id]:border-solid data-[rbd-placeholder-context-id]:border-primary"
          >
            {list.map((item, index) => (
            // @ts-ignore
              <Draggable
                key={item[itemKey] as Key}
                draggableId={String(item[itemKey])}
                index={index}
              >
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    {render(item, { isDragging: snapshot.isDragging, index })}
                  </div>
                )}
              </Draggable>
            ))}
            {dropProvided.placeholder as string}
          </div>
        );
      }}
    </Droppable>
  );
}

export function DraggableWrapper<T>({
  list,
  id,
  itemKey,
  render,
  onChange,
}: {
  list: T[];
  id: string;
  itemKey: keyof T;
  render: (item: T, option: { isDragging: boolean }) => ReactNode;
  onChange?: (source: T, target: T, sourceIndex: number, targetIndex: number) => void;
}) {
  const onDragEnd: OnDragEndResponder = ({ destination, source }) => {
    console.log({ destination, source });
    if (!destination) return;
    if (destination.index === source.index && destination.droppableId === source.droppableId)
      return;
    // console.log({ destination, source });
    onChange(list[source.index], list[destination.index], source.index, destination.index);
  };
  return (
    // @ts-ignore
    <DragDropContext onDragEnd={onDragEnd}>
      {/* @ts-ignore */}
      <Droppable droppableId={id}>
        {(dropProvided) => (
          <div ref={dropProvided.innerRef} {...dropProvided.droppableProps}>
            {list.map((item, index) => (
            // @ts-ignore
              <Draggable
                key={item[itemKey] as Key}
                draggableId={String(item[itemKey])}
                index={index}
              >
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    {render(item, { isDragging: snapshot.isDragging })}
                  </div>
                )}
              </Draggable>
            ))}
            {dropProvided.placeholder as any}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}

export function ResizePanelGroupWrapper({
  children,
  noResizeAble,
}: {
  children: ReactNode;
  noResizeAble?: boolean;
}) {
  if (noResizeAble) return children;
  return <PanelGroup direction="horizontal">{children}</PanelGroup>;
}

export function ResizePanelWrapper({
  children,
  noResizeAble,
  ...props
}: PanelProps & { children: ReactNode; noResizeAble?: boolean }) {
  if (noResizeAble) return children;

  return (
    <Panel {...props} className="min-w-[323px] max-w-[645px]">
      {children}
    </Panel>
  );
}

export const ResizableBoxWrapper = () => {};

export type CommonPopoverRef = {
  show: () => void;
  hide: () => void;
  toggle: () => void;
};

export const useCommonPopoverRef = (ref: React.Ref<CommonPopoverRef>) => {
  const commonPopoverRef = useRef<CommonPopoverRef>(null);

  useImperativeHandle(ref, () => ({
    show: () => {
      commonPopoverRef.current.show();
    },
    hide: () => {
      commonPopoverRef.current.hide();
    },
    toggle: () => {
      commonPopoverRef.current.toggle();
    },
  }));

  const onHide = () => {
    commonPopoverRef.current.hide();
  };

  const onShow = () => {
    commonPopoverRef.current.show();
  };
  const onToggle = () => {
    commonPopoverRef.current.toggle();
  };

  return { onHide, onShow, onToggle, commonPopoverRef };
};
export const CommonPopover = forwardRef<
  CommonPopoverRef,
  {
    width?: number | string;
    content: ReactNode;
    props?: Pick<
      PopoverProps,
      'trigger' | 'placement' | 'destroyTooltipOnHide' | 'getPopupContainer'
    >;
    render?: ({ open }: { open: boolean; setOpen: (open: boolean) => void }) => ReactNode;
    children?: ReactNode;
    classNames?: { content?: string };
    onOpenChange?: (open: boolean) => void;
  }
>(({ width, content, children, props, render, classNames, onOpenChange }, ref) => {
  const [open, setOpen] = useState<boolean>(false);
  useImperativeHandle(ref, () => {
    return {
      show: () => {
        onOpenChange?.(true);
        setOpen(true);
      },
      hide: () => {
        onOpenChange?.(false);
        setOpen(false);
      },
      toggle: () => {
        setOpen((pre) => {
          onOpenChange?.(!pre);
          return !pre;
        });
      },
    };
  });
  return (
    <Popover
      destroyTooltipOnHide
      overlayInnerStyle={{ padding: 0, borderRadius: 4, width: width || 220 }}
      arrow={false}
      content={<div className={twMerge('py-1', classNames?.content)}>{content}</div>}
      open={open}
      onOpenChange={(o) => {
        // console.log(o);
        onOpenChange?.(o);
        setOpen(o);
      }}
      {...props}
    >
      {children || render?.({ open, setOpen })}
    </Popover>
  );
});

export function VirtualScrollList<
  T extends object,
  P extends { page: number; num: number; key: string },
>({
  getList,
  itemKey,
  children,
  itemHeight,
  height,
  placeholder,
  spinning,
  chosenList = [],
  chosenKeyList = [],
}: {
  getList: (params: P) => Promise<
    API.ResponseModel & {
      data?: API.ResponsePageModel & { res: T[] };
    }
  >;
  itemKey: keyof T;
  placeholder: string;
  spinning?: boolean;
  chosenList?: T[];
  chosenKeyList?: T[keyof T][];
} & Pick<ListProps<T>, 'children' | 'itemHeight' | 'height'>) {
  const [list, setList] = useState<T[]>([]);
  const [params, setParams] = useState<P>({ key: '', num: 10, page: 1 } as P);
  const [isDone, setIsDone] = useState<boolean>(false);
  const { loading, run } = useRequest(getList, {
    // manual: true,
    defaultParams: [params],
    onSuccess: (res, [p]) => {
      const nList = res?.data?.res?.filter((item) => !!item[itemKey]) || [];
      setList((pre) => {
        if (p.page === 1) return nList || [];
        return [...pre, ...(nList || [])];
      });
      setIsDone(res?.data?.res?.length < p.num);
      setParams(p);
    },
  });
  const onScroll = (e: React.UIEvent<HTMLElement, UIEvent>) => {
    if (isDone) return;
    if (Math.abs(e.currentTarget.scrollHeight - e.currentTarget.scrollTop - height) <= 16) {
      run({ ...params, page: params.page + 1 });
    }
  };

  const { run: onChangeValue } = useDebounceFn<React.ChangeEventHandler<HTMLInputElement>>(
    (e) => {
      run({ ...params, key: e.currentTarget.value || '', page: 1 });
    },
    {
      wait: 500,
    },
  );

  const [allList, setAllList] = useState<T[]>([]);
  useEffect(() => {
    // console.log({ chosenList, list });
    if (!chosenList?.length) {
      setAllList(list);
      return;
    }
    setAllList([
      ...chosenList,
      ...list.filter((item) => !chosenList?.find?.((chosen) => chosen[itemKey] === item[itemKey])),
    ]);
  }, [chosenList, itemKey, list]);

  return (
    <Spin spinning={spinning || loading}>
      <div className="border-0 !border-b border-solid border-[#E5E5E5]">
        <Input
          variant="borderless"
          placeholder={placeholder}
          classNames={{ input: 'px-3 py-2 text-sm leading-5' }}
          onChange={onChangeValue}
        ></Input>
      </div>
      <VirtualList<T>
        data={allList}
        itemKey={(item) => item[itemKey] as Key}
        virtual
        children={children}
        height={height}
        itemHeight={itemHeight}
        onScroll={onScroll}
        // scrollWidth={6}
        styles={{
          verticalScrollBar: {
            width: 6,
          },
          verticalScrollBarThumb: {
            backgroundColor: '#cacaca',
          },
        }}
      ></VirtualList>
    </Spin>
  );
}

export const CommonDrawer = ({
  children,
  drawerProps,
}: {
  children: ReactNode;
  drawerProps?: DrawerProps;
}) => {
  return (
    <Drawer
      title={null}
      footer={null}
      closable={false}
      classNames={{
        body: '!p-0',
      }}
      {...drawerProps}
      autoFocus={false}
      destroyOnClose
    >
      <div className="h-full  overflow-hidden">{children}</div>
    </Drawer>
  );
};

export const CommonSelectLine = ({
  children,
  isChecked,
  onChosen,
  wrapperClassName,
}: {
  children: ReactNode;
  isChecked?: boolean;
  onChosen?: () => void;
  wrapperClassName?: string;
}) => {
  return (
    <div
      className={twMerge(
        'flex h-9 cursor-pointer items-center justify-between gap-x-2 px-3 text-black hover:bg-[#f2f2f2]',
        wrapperClassName,
      )}
      onClick={onChosen}
    >
      <div className="flex-auto">{children}</div>
      {isChecked && (
        <Icon
          type="CommonCheck"
          style={{ fontSize: 24 }}
          className="flex-none text-[#007AEB]"
        ></Icon>
      )}
    </div>
  );
};
