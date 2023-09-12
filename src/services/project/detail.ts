// @ts-ignore
/* eslint-disable */
import { request } from 'src/utils/http';

/** 根据类型获取角色列表 GET /api/project/role/list */
export async function getProjectRoleList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getProjectRoleListParams,
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: API.getProjectInfoListModel;
    }
  >('/project/role/list', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}
/** 获取项目详情 GET /api/project/info/list */
export async function getProjectInfoList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getProjectInfoListParams,
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: API.getProjectInfoListModel;
    }
  >('/project/info/list', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取项目类型 GET /api/project/type/list */
export async function getProjectTypeList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  // params?: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: API.getProjectTypeListModel[];
    }
  >('/project/type/list', {
    method: 'GET',

    ...(options || {}),
  });
}

/** 无分页查询部门 GET /api/project/depart/list */
export async function getProjectDepartList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  // params?: { [key: string]: any },
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: { id?: number; name?: string }[];
    }
  >('/project/dept/list', {
    method: 'GET',

    ...(options || {}),
  });
}

/** 无分页查询专业 GET /api/project/major/list */
export async function getProjectMajorList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  // params?: { [key: string]: any },
  params?: { child_type_id: number },
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: { id?: number; name?: string }[];
    }
  >('/project/major/list', {
    method: 'GET',
    params: { ...params },

    ...(options || {}),
  });
}

/** 无分页查询阶段 GET /api/project/phase/list */
export async function getProjectPhaseList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  // params?: { [key: string]: any },
  params?: { child_type_id: number },
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: { id?: number; name?: string }[];
    }
  >('/project/phase/list', {
    method: 'GET',
    params: { ...params },

    ...(options || {}),
  });
}

/** 创建或修改项目 POST /api/project/info/create */
export async function postProjectInfoCreate(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  body: API.postProjectInfoCreateParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel>('/project/info/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
