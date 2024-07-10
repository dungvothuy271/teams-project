import { get } from 'src/utils/http';

interface ISearchParams {
  is_completed?: string;
  name?: string;
  type?: string;
  status?: string;
  key?: string;
  page?: number;
  num?: number;
}

// 获取菜单列表
export const getMenuList = (is_completed?: string) => {
  return get('/todoList/menu/list', { is_completed });
};

// 获取菜单列表
export const getToDoListNum = (name?: string) => {
  return get('/todoList/todoList/num', { name });
};

// 获取系统类型
export const getTypeList = (name?: string, is_completed?: string): Promise<{ data?: string[] }> => {
  return get('/todoList/type/list', { name, is_completed });
};

// 获取待办状态
export const getStatusList = (name?: string): Promise<{ data?: string[] }> => {
  return get('/todoList/status/list', { name });
};

// 获取待办列表
export const getTodoList = (
  params: ISearchParams,
): Promise<{
  data?: {
    index?: { total: number; page: number; num: number };
    res?: {
      mEMO: string;
      bOETYPENAME: string;
      bOEEMPLOYEENAME: string;
      bOESTATUS: string;
      date: string;
    }[];
  };
}> => {
  return get('/todoList/search/list', params);
};

// 获取待办列表
export const getApplication = (params: {
  app_name: string;
}): Promise<{
  data?: {
    name: string;
    display_name: string;
    logo: string;
  };
}> => {
  return get('/roleData/application/get', params);
};
