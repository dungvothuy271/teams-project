import { useBoolean, useRequest, useSize } from 'ahooks';
import { App } from 'antd';
import dayjs from 'dayjs';
import { isBoolean, orderBy } from 'lodash';
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  postBoardCardAllByUser,
  postBoardCardCreate,
  postBoardCardDelete,
  postBoardCardUpdate,
  postBoardPersonal,
} from 'src/services/checkList';
import { isMobile } from 'react-device-detect';
import isBetween from 'dayjs/plugin/isBetween';

dayjs.extend(isBetween);

export const getTimeString = (date?: string, showBeforeToday?: boolean): [string, boolean] => {
  if (!date) return ['', false];
  const [cD, nD] = [dayjs(date), dayjs()];
  if (cD.isSame(nD, 'day')) {
    return ['今天', false];
  }
  const isBeforeToday = cD.isBefore(nD, 'day');
  if (cD.isBefore(nD, 'year')) {
    return [cD.format('YY/MM/DD'), isBeforeToday];
  }
  return [cD.format('MM/DD'), isBeforeToday];
};

export const dateKeyJson = {
  all: '所有',
  today: '今天',
  tomorrow: '明天',
  week: '近七天',
} as const;

type IDateKey = keyof typeof dateKeyJson;
export const dateSelectList = Object.entries(dateKeyJson) as [IDateKey, string][];

const groupKeyJson = {
  default: '默认',
  status: '状态',
} as const;

type IGroupKey = keyof typeof groupKeyJson;
export const groupSelectList = Object.entries(groupKeyJson) as [IGroupKey, string][];

const sortKeyJson = {
  default: '手动',
  endedAt: '截止时间',
  priority: '优先级',
  updatedAt: '更新时间',
  createdAt: '创建时间',
} as const;

type ISortKey = keyof typeof sortKeyJson;
export const sortSelectList = Object.entries(sortKeyJson) as [ISortKey, string][];

export const getShowListByDateOrSort = (
  list: API.postBoardCardAllByUserModel[],
  type: 'date' | 'sort',
  value: IDateKey | ISortKey,
) => {
  // let nList = list;
  if (type === 'date') {
    const key = value as IDateKey;
    if (key === 'all') return list;
    if (key === 'today')
      return list.filter((item) =>
        dayjs(item.endedAt).isBetween(dayjs(), dayjs().add(1, 'day'), 'day'),
      );
    if (key === 'tomorrow') {
      return list.filter((item) =>
        dayjs(item.endedAt).isBetween(dayjs().add(1, 'day'), dayjs().add(2, 'day'), 'day'),
      );
    }
    if (key === 'week') {
      return list.filter((item) =>
        dayjs(item.endedAt).isBetween(dayjs(), dayjs().add(7, 'day'), 'day'),
      );
    }
  }
  if (type === 'sort') {
    const key = value as ISortKey;
    if (key === 'default') return list;
    // console.log(key, list, orderBy(list, key, key === 'priority' ? 'asc' : 'desc'));
    return orderBy(list, key, key === 'priority' ? 'asc' : 'desc');
  }
};

export const statusShowTitleList = ['新建', '重新打开', '处理中', '延后处理', '已解决'];

export const CheckContext = createContext<{
  add: typeof postBoardCardCreate;
  update: typeof postBoardCardUpdate;
  deleteItem: typeof postBoardCardDelete;
  loading: boolean;
  list: API.postBoardCardAllByUserModel[];
  statusList: API.postBoardPersonalModel['boardStatuslist'];
  chosenData?: Partial<API.postBoardCardAllByUserModel>;
  setChosenData: (item: Partial<API.postBoardCardAllByUserModel>) => void;
  isMobileLayout: boolean;
  drawerOpen: boolean;
  changeDrawerOpen: (open: boolean) => void;
  hideTabList: string[];
  onChangeHideTabList: (tab: string | boolean) => void;
  toggleTabList: string[];
  onChangeToggleTabList: (tab: string | boolean) => void;
  sortKey: ISortKey;
  dateKey: IDateKey;
  groupKey: IGroupKey;
  onChangeFilterKey: (
    type: 'sort' | 'date' | 'group',
    value: IDateKey | IGroupKey | ISortKey,
  ) => void;
  isMobile: boolean;
} | null>(null);

const useCheckList = (cbk: (list: API.postBoardCardAllByUserModel[]) => void) => {
  const [statusList, setStatusList] = useState<API.postBoardPersonalModel['boardStatuslist']>([]);
  const [board, setBoard] = useState<Partial<API.postBoardPersonalModel['board']>>({});
  const { loading } = useRequest(postBoardPersonal, {
    onSuccess: (data) => {
      setBoard(data?.data?.board || {});
      setStatusList(data?.data?.boardStatuslist || []);
    },
  });

  const [list, setList] = useState<API.postBoardCardAllByUserModel[]>([]);
  const {
    // data: list,
    loading: listLoading,
    run,
  } = useRequest(() => postBoardCardAllByUser({ num: 100000 }), {
    // defaultParams: [{ num: 100000 }],
    onSuccess: (res) => {
      setList(res?.data?.res || []);
      cbk(res?.data?.res || []);
    },
  });
  // console.log(data, list);
  return {
    statusList,
    list,
    loading: loading || listLoading,
    board,
    run,
  };
};

// const sortFilterList = (
//   list: API.postBoardCardAllByUserModel[],
//   { dateKey, groupKey, sortKey }: { dateKey: IDateKey; groupKey: IGroupKey; sortKey: ISortKey },
// ) => {
//   if (!list.length) return [];
//   let nList = list;

//   if (dateKey !== 'all') {
//     if (dateKey === 'today') {
//       nList = list.filter(item=>);
//     }
//   }
// };

// const useFilterList = () => {
//   const [dateKey, setDateKey] = useState<IDateKey>('all');
//   const [groupKey, setGroupKey] = useState<IGroupKey>('default');
//   const [sortKey, setSortKey] = useState<ISortKey>('default');
// };

export const CheckProvider = (props: { children: ReactNode }) => {
  const { message } = App.useApp();
  const [chosenData, setChosenData] = useState<Partial<API.postBoardCardAllByUserModel>>({});
  const {
    list,
    statusList,
    loading,
    board,
    run: getList,
  } = useCheckList((list) => {
    if (chosenData.id) {
      setChosenData(list.find((item) => item.id === chosenData.id) || {});
    }
  });
  const [drawerOpen, { set: changeDrawerOpen }] = useBoolean(false);

  useEffect(() => {
    if (!chosenData.id) {
      changeDrawerOpen(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chosenData.id]);

  const sortEndedAt = (endedAt?: string) => {
    if (!endedAt) return {};
    return { endedAt: dayjs(endedAt).format('YYYY-MM-DD 23:59:59') };
  };

  const { runAsync: deleteItem } = useRequest(postBoardCardDelete, {
    manual: true,
    onSuccess: (_res, [params]) => {
      if (chosenData.uuid === params.uuid) {
        setChosenData({});
      }
      message.success('删除成功');
      getList();
    },
    onError: () => {},
  });

  const { runAsync: update } = useRequest(
    (params: API.postBoardCardUpdateParams) =>
      postBoardCardUpdate({ ...params, ...sortEndedAt(params.endedAt) }),
    {
      manual: true,
      onSuccess: () => {
        message.success('修改成功');
        getList();
      },
      onError: () => {},
    },
  );

  const { runAsync: add } = useRequest(
    (params: API.postBoardCardCreateParams) =>
      postBoardCardCreate({
        boardid: board.id,
        statusName: '新建',
        type: '微任务',
        startedAt: dayjs().format('YYYY-MM-DD 00:00:00'),
        ...params,
        // endedAt: dayjs(params.endedAt).format('YYYY-MM-DD 23:59:59'),
        ...sortEndedAt(params.endedAt),
      }),
    {
      manual: true,
      onSuccess: () => {
        message.success('新建成功');
        getList();
      },
      onError: (e) => {
        console.log(e);
      },
    },
  );

  const size = useSize(document.querySelector('body'));
  const [isMobileLayout, { set: setIsMobile }] = useBoolean(false);
  useEffect(() => {
    setIsMobile(size.width < 640);
  }, [setIsMobile, size.width]);

  const [hideTabList, setHideTabList] = useState<string[]>([]);

  const onChangeHideTabList = useCallback((tab: string | boolean) => {
    setHideTabList((pre) => {
      if (isBoolean(tab)) {
        return [];
      }
      if (pre.includes(tab)) {
        return pre.filter((item) => item !== tab);
      }
      return [...pre, tab];
    });
  }, []);

  const [toggleTabList, setToggleTabList] = useState<string[]>([]);

  const onChangeToggleTabList = useCallback((tab: string | boolean) => {
    setToggleTabList((pre) => {
      if (isBoolean(tab)) {
        return [];
      }
      if (pre.includes(tab)) {
        return pre.filter((item) => item !== tab);
      }
      return [...pre, tab];
    });
  }, []);

  const [dateKey, setDateKey] = useState<IDateKey>('all');
  const [groupKey, setGroupKey] = useState<IGroupKey>('default');
  const [sortKey, setSortKey] = useState<ISortKey>('default');

  const onChangeFilterKey = useCallback(
    (type: 'sort' | 'date' | 'group', value: IDateKey | IGroupKey | ISortKey) => {
      if (type === 'sort') {
        setSortKey(value as ISortKey);
        return;
      }
      if (type === 'date') {
        setDateKey(value as IDateKey);
        return;
      }
      if (type === 'group') {
        setGroupKey(value as IGroupKey);
        return;
      }
    },
    [],
  );

  const [showStatusList, setShowStatusList] = useState<
    API.postBoardPersonalModel['boardStatuslist']
  >([]);

  useEffect(() => {
    // console.log({ toggleTabList });
    const showList =
      statusShowTitleList
        .map((title) => statusList?.find?.((item) => item?.title === title))
        .filter((item) => !!item) || [];
    if (!toggleTabList?.length) {
      setShowStatusList(showList || []);
      return;
    }
    setShowStatusList(showList.filter((item) => !toggleTabList.includes(item.title)));
  }, [statusList, toggleTabList]);

  const [showList, setShowList] = useState<API.postBoardCardAllByUserModel[]>([]);
  useEffect(() => {
    console.log({ list });
    setShowList(
      getShowListByDateOrSort(getShowListByDateOrSort(list, 'date', dateKey), 'sort', sortKey),
    );
  }, [list, sortKey, dateKey]);

  return (
    <CheckContext.Provider
      value={{
        add,
        update,
        loading,
        list: showList,
        statusList: showStatusList,
        deleteItem,
        setChosenData,
        chosenData,
        isMobileLayout,
        isMobile,
        drawerOpen,
        changeDrawerOpen,
        hideTabList,
        onChangeHideTabList,
        toggleTabList,
        onChangeToggleTabList,
        dateKey,
        sortKey,
        groupKey,
        onChangeFilterKey,
      }}
    >
      {props.children}
    </CheckContext.Provider>
  );
};

export const useCheckUpdateAction = (
  { id }: Partial<API.postBoardCardAllByUserModel>,
  onFinally?: () => void,
) => {
  const { update } = useContext(CheckContext);
  const [spinning, setSpinning] = useState<boolean>(false);
  const onUpdate = async (changeData: Partial<API.postBoardCardUpdateParams>) => {
    setSpinning(true);
    try {
      await update({ id, ...changeData });
      onFinally?.();
    } catch {
    } finally {
      setSpinning(false);
    }
  };
  return {
    spinning,
    onUpdate,
  };
};

export const useInputChange = (defaultValue?: string) => {
  const [value, changeValue] = useState<string>(defaultValue || '');
  useEffect(() => {
    changeValue(defaultValue);
  }, [defaultValue]);
  const onChange = (v: string) => {
    changeValue(v || '');
  };
  return { value, onChange };
};
