import { Popover, PopoverProps, Spin, Input, Drawer, DrawerProps } from 'antd';
import React, { forwardRef, Key, ReactNode, useImperativeHandle, useRef, useState } from 'react';
import { twMerge } from 'tailwind-merge';
import VirtualList, { ListProps } from 'rc-virtual-list';
import { useDebounceFn, useRequest } from 'ahooks';
import { Icon } from '@ggyteams/teams-icon';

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
    props?: Pick<PopoverProps, 'trigger' | 'placement' | 'destroyTooltipOnHide'>;
    render?: ({ open }: { open: boolean; setOpen: (open: boolean) => void }) => ReactNode;
    children?: ReactNode;
    classNames?: { content?: string };
  }
>(({ width, content, children, props, render, classNames }, ref) => {
  const [open, setOpen] = useState<boolean>(false);
  useImperativeHandle(ref, () => {
    return {
      show: () => {
        setOpen(true);
      },
      hide: () => {
        setOpen(false);
      },
      toggle: () => {
        setOpen((pre) => !pre);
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
      onOpenChange={setOpen}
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
}: {
  getList: (params: P) => Promise<
    API.ResponseModel & {
      data?: API.ResponsePageModel & { res: T[] };
    }
  >;
  itemKey: keyof T;
  placeholder: string;
  spinning?: boolean;
} & Pick<ListProps<T>, 'children' | 'itemHeight' | 'height'>) {
  const [list, setList] = useState<T[]>([]);
  const [params, setParams] = useState<P>({ key: '', num: 10, page: 1 } as P);
  const [isDone, setIsDone] = useState<boolean>(false);
  const { loading, run } = useRequest(getList, {
    // manual: true,
    defaultParams: [params],
    onSuccess: (res, [p]) => {
      const nList = res?.data?.res || [];
      setList((pre) => {
        if (p.page === 1) return nList?.filter((item) => !!item[itemKey]) || [];
        return [...pre, ...(nList?.filter((item) => !!item[itemKey]) || [])];
      });
      setIsDone(nList.length < p.num);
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
        data={list}
        itemKey={(item) => item[itemKey] as Key}
        virtual
        children={children}
        height={height}
        itemHeight={itemHeight}
        onScroll={onScroll}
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
      // destroyOnClose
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
        'flex h-9 cursor-pointer items-center justify-between gap-x-2 px-3 text-black hover:bg-[#CCE4FB]',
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
