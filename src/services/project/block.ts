import { request } from 'src/utils/http';


export async function memberList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.memberList_openAPI_exportParams,
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & { data: any }
  >('/teams/member_mana/list', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

export async function deleteCard(
  params: { [key: string]: any },
  options?: { [key: string]: any },
  ) {
  return request<
    API.ResponseModel & { data: any }
  >('/teams/board/card/delete', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

// 获取看板列表
export async function getallList(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & { data: any }
  >('/teams/board/show', {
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
  return request<
    API.ResponseModel & { data: any }
  >('/teams/board/statuslist/get/all/by/boardid', {
    method: 'POST',
    data: {
      ...params,
    },
    ...(options || {}),
  });
}

// 待办标签
export async function getTag(
  params: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & { data: any }
  >('/teams/board/tags/get/all/by/boardid', {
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
  return request<
    API.ResponseModel & { data: any }
  >('/teams/board/card/filter', {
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
  return request<
    API.ResponseModel & { data: any }
  >('/teams/board/card/get', {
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
  return request<
    API.ResponseModel & { data: any }
  >('/teams/project/detail/v2', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
