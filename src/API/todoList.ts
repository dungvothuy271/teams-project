import { get, post } from 'src/utils/http';

interface ISearchParams {
  is_completed?: string;
  menu_id?: string;
  type?: string;
  status?: string;
  name?: string;
  page?: number;
  num?: number;
}

// 获取菜单列表
export const getMenuList = (is_completed?: string) => {
  return get('/todoList/menu/list', { is_completed });
};

// 获取系统类型
export const getTypeList = (menu_id?: string, is_completed?: string) => {
  return get('/todoList/type/list', { menu_id, is_completed });
};

// 获取待办状态
export const getStatusList = (menu_id?: string) => {
  return get('/todoList/status/list', { menu_id });
};

// 获取待办列表
export const getTodoList = (params: ISearchParams) => {
  return get('/todoList/search/list', params);
};
