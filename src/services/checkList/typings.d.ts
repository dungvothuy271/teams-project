declare namespace API {
  type postBoardPersonalModel = {
    board: {
      category: string;
      content: string;
      createdAt: string;
      deletedAt: null;
      id: number;
      project_taskid: number;
      title: string;
      updatedAt: string;
      userid: number;
    };
    boardStatuslist: {
      boardid: number;
      createdAt: string;
      icon: string;
      id: number;
      sequence: number;
      status: number;
      title: string;
      updatedAt: string;
    }[];
  };
  type postBoardCardAllByUserParams = Partial<{
    beginAt?: string;
    endAt?: string;
    isfinish: number;
    num: number;
    page: number;
    sort: string;
    sort_by: string;
  }>;
  type postBoardCardAllByUserModel = {
    accept_users: string;
    accept_users_info: { avatar: string; isOut: number; name: string; userid: number }[];
    board_name: string;
    boardid: number;
    category: string;
    createdAt: string;
    deletedAt: null;
    description: string;
    effort: number;
    endedAt: string;
    from_users: string;
    from_users_info: { avatar: string; isOut: number; name: string; userid: number }[];
    group_id: number;
    id: number;
    info_users: string;
    logStructs: null;
    owner_user_name: string;
    priority: number;
    project_name: string;
    project_taskid: number;
    region_id: number;
    sequence: number;
    startedAt: string;
    statusName: string;
    taskid: number;
    title: string;
    type: string;
    updated_by: string;
    updatedAt: string;
    userid: number;
    uuid: string;
  };
  type postBoardCardCreateParams = Partial<{
    boardid: number;
    endedAt: string;
    group_id?: number;
    newuserids: number[];
    priority: number;
    startedAt: string;
    statusName: string;
    title: string;
    type: string;
  }>;
  type postBoardCardUpdateParams = Partial<{
    accept_users: string;
    boardid: number;
    category: string;
    description: string;
    endedAt: string;
    group_id?: number;
    id: number;
    priority: number;
    project_taskid?: number;
    taskid?: number;
    sequence: number;
    startedAt: string;
    statusName: string;
    title: string;
    type: string;
  }>;
  type getBoardCardGetParams = {
    id: number;
  };
  type getBoardCardGetModel = postBoardCardAllByUserModel;

  type postProjectListParams = {
    key?: string;
    num?: number;
    page?: number;
  };
  type postProjectListModel = {
    main_dept: string;
    main_dept_id: number;
    pro_start_date: string;
    project_code: string;
    project_name: string;
    project_taskid: string;
  };
  type postBoardUserListParams = {
    key?: string;
    num?: number;
    page?: number;
  };
  type postBoardUserListModel = {
    avatar: string;
    name: string;
    user_id: number;
  };
  type postBoardCardDeleteParams = {
    uuid: string;
  };
}
