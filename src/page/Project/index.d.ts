export type IListProps = {
  search?: string;
  department_id?: number;
  type: 'card' | 'table';
  list: API.ProjectListModel[];
  getList: (p?: any) => void;
  menuList?: API.DepartmentListModel[];
  reloadDepartmentList?: () => void;
};
