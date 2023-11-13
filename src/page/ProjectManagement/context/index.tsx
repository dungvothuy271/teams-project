import React, { createContext, useCallback, useEffect, useState } from 'react';
import { getFilterList, getViewList } from 'src/services/procureRec';
import { IViewList } from '..';
import { useSearchParams } from 'react-router-dom';

// export default createContext(null);
export const HeaderContext = createContext<{
  data: API.GetViewListModel;
  onChange: React.Dispatch<React.SetStateAction<API.GetViewListModel>>;
  list: IViewList;
  getList: (props?: {
    isInitial?: boolean;
    view_show_id?: API.GetViewListModel['view_show_id'];
  }) => Promise<void>;
} | null>(null);

export const HeaderProvider: React.FC<{ children: React.ReactNode; type?: 'view' | 'project' }> = (
  props,
) => {
  const [urlSearchParams, setUrlSearchParams] = useSearchParams();
  const [data, setData] = useState<API.GetViewListModel>({});

  const [list, setList] = useState<IViewList>([]);

  const onChange = useCallback(
    (chosenData: API.GetViewListModel) => {
      setData(chosenData);
      setUrlSearchParams(
        (pre) => {
          return {
            ...Object.fromEntries([...pre.entries()]),
            view_show_id: chosenData.view_show_id,
          };
        },
        { replace: true },
      );
      // console.log(123);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [setUrlSearchParams],
  );

  const getList = useCallback(
    async (props: { isInitial?: boolean; view_show_id?: API.GetViewListModel['view_show_id'] }) => {
      const { isInitial, view_show_id } = props || {};
      // console.log({ view_show_id, isInitial });
      try {
        const res = await getViewList();

        if (isInitial) onChange(res.data?.[0] || {});
        if (view_show_id) {
          onChange(res.data?.find((item) => item.view_show_id === view_show_id) || {});
        }

        // onChange(
        //   (isInitial || view_show_id === 'undefined'
        //     ? res.data?.[0]
        //     : res.data?.find((item) => item.view_show_id === view_show_id)) || {},
        // );

        setList(
          (res.data || []).reduce(
            (pre, item) => {
              pre[item.view_type === 1 ? 0 : 1].list.push(item);
              return pre;
            },
            [
              { name: '默认视图', list: [], view_type: 1 },
              { name: '自定义视图', list: [], view_type: 2 },
            ],
          ),
        );
      } catch {
      } finally {
      }
    },
    [onChange],
  );

  useEffect(() => {
    if (props?.type === 'view') {
      const view_show_id = urlSearchParams.get('view_show_id');
      getList(
        view_show_id && view_show_id !== 'undefined' ? { view_show_id } : { isInitial: true },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <HeaderContext.Provider value={{ data, onChange, list, getList }}>
      {props.children}
    </HeaderContext.Provider>
  );
};

export const ViewEditContext = createContext<{
  filterList: API.GetFilterListModel[];
  spinning: boolean;
  getInitialChosenItemList: (searchList: API.GetViewListModel['view_search']) => void;
  initialChosenItemList: API.GetFilterListModel[];
}>(null);

export const ViewEditProvider: React.FC<{
  children: React.ReactNode;
  type?: 'view' | 'project';
}> = (props) => {
  const [filterList, setFilterList] = useState<API.GetFilterListModel[]>([]);
  const [spinning, setSpinning] = useState<boolean>(true);
  const [initialChosenItemList, setInitialChosenItemList] = useState<API.GetFilterListModel[]>([]);

  const getList = async () => {
    setSpinning(true);
    try {
      const res = await getFilterList();
      setFilterList(res.data || []);
    } catch {
    } finally {
      console.log('finally');
      setSpinning(false);
    }
  };

  const getInitialChosenItemList = useCallback(
    (searchList: API.GetViewListModel['view_search']) => {
      setInitialChosenItemList(
        searchList?.map(
          (item) => filterList?.find((filterItem) => filterItem.filter_key === item.filter_key),
        ) || [],
      );
    },
    [filterList],
  );

  useEffect(() => {
    if (props?.type === 'view') getList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <ViewEditContext.Provider
      value={{ filterList, spinning, getInitialChosenItemList, initialChosenItemList }}
    >
      {props.children}
    </ViewEditContext.Provider>
  );
};
