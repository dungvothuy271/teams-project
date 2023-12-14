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
    page?: number;
    num?: number;
    group_id?: number | string;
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

  type ResponsePageModel = {
    index?: {
      total?: number;
      page?: number;
      num?: number;
    };
  };

  type DepartmentListModel = {
    main_depart_id?: number;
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
    color?: string;
    role_group_id?: number;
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
    copy_enable?: boolean;
    delete_enable?: boolean;
    edit_enable?: boolean;
    association_enable?: boolean;
    child_type?: string;
  };

  type getProjectCodeListParams = {
    /**
     * 搜索关键字
     */
    key?: string;
    /**
     * 数量
     */
    num?: number;
    /**
     * 排序规则（DESC，ASC）
     */
    orderType?: string;
    /**
     * 页数
     */
    page?: number;
    /**
     * 排序字段（createdAt）
     */
    sort?: string;
  };
  type getProjectCodeListModel = {
    code?: string;
    name?: string;
  };
  type postProjectAssociationParams = {
    /**
     * 绑定的编码
     */
    code: string;
    /**
     * 项目id
     */
    project_taskid: number;
  };
  type postProjectAssociationModel = {
    /**
     * status未返回成功时候描述
     */
    info: string;
    /**
     * 项目id
     */
    project_taskid: number;
    /**
     * 关联状态： 1-表示成功
     */
    status: number;
  };
  type postProjectDeleteParams = {
    /**
     * 项目ID
     */
    project_taskid: number;
  };

  type postProjectDeleteModel = {
    /**
     * status未返回成功时候描述
     */
    info: string;
    /**
     * 项目id
     */
    project_taskid: number;
    /**
     * 关联状态： 1-表示成功
     */
    status: number;
  };

  type getProjectRoleListParams = {
    /**
     * 项目子类ID
     */
    child_type_id: number;
    /**
     * 主键ID
     */
    project_taskid: number;
  };

  type getProjectRoleListModel = {
    mange_members?: {
      role_id?: number;
      role_name?: string;
      list: string[];
    }[];
    other_user_table?: {
      columns?: {
        dataIndex?: string;
        hide?: boolean;
        key?: string;
        title?: string;
        type?: string;
      }[];
      value?: string[];
    };
  };
  type getProjectTypeListModel = {
    child?: { id?: number; name?: string }[];
    id?: number;
    name?: string;
  };
  type getProjectInfoListParams = {
    /**
     * 主键ID
     */
    project_taskid?: string;
  };

  type getProjectInfoListModel = {
    name?: string;
    /**
     * 头像
     */
    avatar?: string;
    /**
     * 项目编码
     */
    project_taskid?: string;
    /**
     * 父级项目ID
     */
    project_type?: number;
    /**
     * 父级项目名称
     */
    type?: string;
    child?: {
      /**
       * 子级项目
       */
      child_type: string;
      /**
       * 子级项目ID
       */
      child_type_id: number;
    };
    main_depart?: {
      /**
       * 部门ID
       */
      depart_id?: number;
      /**
       * 部门名称
       */
      depart_name?: string;
    }[];
    other_depart?: {
      /**
       * 部门ID
       */
      depart_id?: number;
      /**
       * 部门名称
       */
      depart_name?: string;
    }[];
    mange_members?: {
      /**
       * 列ID
       */
      role_id?: number;
      /**
       * 列名
       */
      role_name?: string;
      list?: {
        avatar: string;
        user_id: number;
        user_name: string;
      }[];
    }[];
    other_depart?: {
      depart_id?: number;
      depart_name?: string;
    }[];
    other_user_table?: {
      columns?: {
        dataIndex?: string;
        hide?: boolean;
        key?: string;
        title?: string;
        type?: 'text' | 'select' | 'muti-select';
      }[];
      value?: {
        [key: string]: { avatar?: string; user_id?: number; user_name?: string }[] | string;
      }[];
    };
    code?: string;
  };

  type postProjectInfoCreateParams = {
    /**
     * 头像
     */
    avatar?: string;
    child_type_id?: number;
    main_depart?: number[];
    mange_members?: {
      list?: number[];
      /**
       * 列ID
       */
      role_id?: number;
    }[];
    /**
     * 项目名称
     */
    name?: string;
    other_depart?: number[];
    other_user_table?: ({ uuid?: string; phase?: string; major?: string[] } & Partial<
      Record<string, number[]>
    >)[];
    /**
     * 项目编码
     */
    project_taskid?: string;
    /**
     * 父级项目ID
     */
    project_type?: number;
    code?: string;
  };
  type getUserListParams = {
    /** 开始时间 */
    beginAt?: string;
    /** 结束时间 */
    endAt?: string;
    /** 搜索关键字 */
    key?: string;
    /** 数量 */
    num?: number;
    /** 排序规则 */
    orderType?: string;
    /** 页数 */
    page?: number;
    /** 排序字段 */
    sort?: string;
  };
  type getUserListModel = {
    /** 头像 */
    avatar?: string;
    id?: number;
    /** 用户名 */
    realName?: string;
  };
}
