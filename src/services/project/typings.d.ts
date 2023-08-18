declare namespace API {
  type getDepartmentListParams = {
    /** 搜索关键字 */
    key?: string;
    token?: string;
  };

  type getList_openAPI_exportParams = {
    /** 搜索关键字 */
    key?: string;
    token?: string;
    department_id?: number;
  };

  type memberList_openAPI_exportParams = {
    /** 搜索关键字 */
    key?: string;
    token?: string;
    department_id?: number;
  };

  type getListByDepartIdParams = {
    /** 部门ID */
    department_id?: number;
    /** 页数 */
    page?: number;
    /** 条数 */
    num?: number;
    /** 搜索关键字 */
    key?: string;
    token?: string;
  };

  type ResponseModel = {
    /** 0成功 */
    code?: number;
    // data?: any;
    /** 返回消息 */
    msg?: string;
  };

  type ResponsePageData = {
    // list?: any;
    page?: number;
    page_size?: number;
    total?: number;
  };

  type DepartmentListModel = {
    main_depart_oid?: number;
    main_depart_name?: string;
    total?: number;
    is_owner?: boolean;
  };

  type ChildProjectTypeListModel = {
    id?: number;
    createdAt?: string;
    updatedAt?: string;
    deletedAt?: any;
    name?: string;
    status?: number;
    open?: number;
    parent_type_id?: number;
  };

  type ProjectListModel = {
    project_taskid?: number;
    name?: string;
    type_name?: string;
    color?: string;
    status?: number;
    avatar?: string;
    project_level?: string;
    main_depart_name?: string;
    project_phase_type_list?: string[];
    child_project_type_list?: ChildProjectTypeListModel[];
  };
}
