import { useBoolean, useRequest, useSize } from 'ahooks';
import { App } from 'antd';
import dayjs from 'dayjs';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  postBoardCardAllByUser,
  postBoardCardCreate,
  postBoardCardDelete,
  postBoardCardUpdate,
  postBoardPersonal,
} from 'src/services/checkList';

export const CheckContext = createContext<{
  add: typeof postBoardCardCreate;
  update: typeof postBoardCardUpdate;
  deleteItem: typeof postBoardCardDelete;
  loading: boolean;
  list: API.postBoardCardAllByUserModel[];
  statusList: API.postBoardPersonalModel['boardStatuslist'];
  chosenData?: Partial<API.postBoardCardAllByUserModel>;
  setChosenData: (item: Partial<API.postBoardCardAllByUserModel>) => void;
  isMobile: boolean;
  drawerOpen: boolean;
  changeDrawerOpen: (open: boolean) => void;
} | null>(null);

const useCheckList = (cbk: (list: API.postBoardCardAllByUserModel[]) => void) => {
  const { data, loading } = useRequest(postBoardPersonal);
  const {
    data: list,
    loading: listLoading,
    run,
  } = useRequest(() => postBoardCardAllByUser({ num: 100000 }), {
    // defaultParams: [{ num: 100000 }],
    onSuccess: (res) => {
      cbk(res?.data?.res || []);
    },
  });
  // console.log(data, list);
  return {
    statusList: data?.data?.boardStatuslist || [],
    data,
    list: list?.data?.res || [],
    loading: loading || listLoading,
    board: data?.data?.board,
    run,
  };
};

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
  const [isMobile, { set: setIsMobile }] = useBoolean(false);
  useEffect(() => {
    setIsMobile(size.width < 640);
  }, [setIsMobile, size.width]);

  return (
    <CheckContext.Provider
      value={{
        add,
        update,
        loading,
        list,
        statusList,
        deleteItem,
        setChosenData,
        chosenData,
        isMobile,
        drawerOpen,
        changeDrawerOpen,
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
