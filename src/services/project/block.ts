import { request } from 'src/utils/http';

export async function memberList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.memberList_openAPI_exportParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/member_mana/list', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function deleteCard(params: { [key: string]: any }, options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/delete', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

// 获取看板列表
export async function getallList(params: { [key: string]: any }, options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data: any }>('/teams/board/show', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

// 获取筛选状态
export async function getStatusList(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/statuslist/get/all/by/boardid', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

// 待办标签
export async function getTag(params: { [key: string]: any }, options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data: any }>('/teams/board/tags/get/all/by/boardid', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function getCardData(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/filter', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function getCardEdit(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/get', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function getProjectTaskDetail(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/project/detail/v2', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function addStatusList(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/statuslist/create', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function deleteStatusList(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/statuslist/delete', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function updateStatusList(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/statuslist/update', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function deleteBlock(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/tags/delete', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function updateCardInfo(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/update', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function allMember(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.memberList_openAPI_exportParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/admin/user_mana/list', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function addBacklog(params: { [key: string]: any }, options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/create', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function setChangeProject(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/project/change', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function addUser(params: { [key: string]: any }, options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/add/users', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function deleteUser(params: { [key: string]: any }, options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/delete/users', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function addTagList(params: { [key: string]: any }, options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/add/tag', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function groupRegionListProject(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/user/all', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function deleteTagList(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/delete/tag', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function deleteCreator(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/delete/from/users', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function addCreator(params: { [key: string]: any }, options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/add/from/users', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function sendDynamic(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/comment/create', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function getDynamic(params: { [key: string]: any }, options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/get/comments', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function deleteComment(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/comment/delete', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function getChangeLog(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/notification/list', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function addBlockTag(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/tags/create', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function deleteBlockTag(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/tags/delete', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function updateTagList(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/tags/update', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function allColumns(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/columns', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function allCardData(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/search/v2', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function getUser(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/userData/addr_book/user/list', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}


export async function getAllUser(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/users/init', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function getAllProject(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/board/init', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function updateCard(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data: any }>('/teams/board/card/insert/update', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}
