// @ts-ignore
/* eslint-disable */
import { request } from 'src/utils/http';

/** 获取个人看班 POST /api/teams/board/personal */
export async function postBoardPersonal(options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data?: API.postBoardPersonalModel }>(
    '/teams/board/personal',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      ...(options || {}),
    },
  );
}

/** 清单列表 POST /api/teams/board/card/all/by/user */
export async function postBoardCardAllByUser(
  data: API.postBoardCardAllByUserParams,
  // options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: API.ResponsePageModel & { res: API.postBoardCardAllByUserModel[] };
    }
  >('/teams/board/card/all/by/user', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: data,
    // ...(options || {}),
  });
}

/** 新建待办 POST /api/teams/board/card/create */
export async function postBoardCardCreate(
  data: API.postBoardCardCreateParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel>('/teams/board/card/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: data,
    ...(options || {}),
  });
}

/** 更新待办 POST /api/teams/board/card/update */
export async function postBoardCardUpdate(
  data: API.postBoardCardUpdateParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel>('/teams/board/card/update', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: data,
    ...(options || {}),
  });
}

/** 删除待办 POST /api/teams/board/card/delete */
export async function postBoardCardDelete(
  data: API.postBoardCardDeleteParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel>('/teams/board/card/delete', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: data,
    ...(options || {}),
  });
}

/** 待办详情 get /api/teams/board/card/get */
export async function getBoardCardGet(
  data: API.getBoardCardGetParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: API.getBoardCardGetModel }>('/teams/board/card/get', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: data,
    ...(options || {}),
  });
}

/** 项目搜索 POST /api/cooperate/project/list */
export async function postProjectList(data: API.postProjectListParams) {
  return request<
    API.ResponseModel & {
      data?: API.ResponsePageModel & { res: API.postProjectListModel[] };
    }
  >('/cooperate/project/list', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: data,
  });
}

/** 直拍人搜索 POST /api/teams/board/user/list */
export async function postBoardUserList(data: API.postBoardUserListParams) {
  return request<
    API.ResponseModel & {
      data?: API.ResponsePageModel & { res: API.postBoardUserListModel[] };
    }
  >('/teams/board/user/list', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: data,
  });
}
