import { useState } from 'react';

export type IAjaxJson<T extends object, ListVO extends object> = {
  isPageData?: boolean;
  params?: T;
  list?: ListVO[];
  ajax: (params?: T) => Promise<any>;
  convert?: (params?: T) => T;
  transform?: (values: ListVO[]) => ListVO[]; // 掉接口后格式化数据
  cbk?: (values: ListVO[], responseValues?: any) => void; // 接口成功后回调
};

export interface IUseListHooks {
  <ReqDTO extends object, ListVO extends object>(v1: IAjaxJson<ReqDTO, ListVO>): {
    list: ListVO[];
    total?: number;
    changeParams: (p: ReqDTO) => void;
    loading: boolean;
    params?: ReqDTO;
    getList?: (p?: any) => void;
  };
}

const useListRequest: IUseListHooks = ({
  isPageData,
  params: baseParams,
  ajax,
  transform,
  cbk,
  list: baseList = [],
  convert,
}) => {
  const [params, setParams] = useState(baseParams);
  const [loading, setLoading] = useState<boolean>(false);

  const [list, setList] = useState(baseList);
  const [total, setTotal] = useState<number>(0);

  const getList = async (p: typeof baseParams) => {
    setLoading(true);
    try {
      const toParams = convert?.({ ...params, ...p }) || { ...params, ...p };
      const { data } = await ajax(toParams);
      const [tList = [], t] = isPageData ? [data?.list, data?.total] : [data, 0];
      setList(transform?.(tList) || tList);
      setTotal(t);
      cbk?.(tList, data);
    } catch {}
    setLoading(false);
  };

  const changeParams = (p: API.getListByDepartIdParams) => {
    setParams({ ...params, ...p });
    getList({ ...params, ...p });
  };

  return { list, changeParams, loading, params, total, getList };
};

export default useListRequest;
