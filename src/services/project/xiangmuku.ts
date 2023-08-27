// @ts-ignore
/* eslint-disable */
import { request } from 'src/utils/http';

/** 获取部门列表接口 GET /api/project/department/list */
export async function getDepartmentList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getDepartmentListParams,
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: API.DepartmentListModel[];
    }
  >('/project/department/list', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 根据部门ID获取项目列表接口 GET /api/project/list/by_depart_id */
export async function getListByDepartId(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getListByDepartIdParams,
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & { data: API.ResponsePageData & { list: API.DepartmentListModel[] } }
  >('/project/list/by_depart_id', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 导出项目列表接口 GET /api/project/list/export */
export async function getListExport(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getList_openAPI_exportParams,
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & { data: API.ResponsePageData & { list: API.DepartmentListModel[] } }
  >('/project/list/export', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 项目编码列表 GET /api/project/code/list */
export async function getProjectCodeList(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getProjectCodeListParams,
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: API.ResponsePageModel & { res?: API.getProjectCodeListModel[] };
    }
  >('/project/code/list', {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 关联项目 POST /api/project/association */
export async function postProjectAssociation(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  body: API.postProjectAssociationParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data?: API.postProjectAssociationModel }>(
    '/project/association',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      data: body,
      ...(options || {}),
    },
  );
}

/** 删除项目 POST /api//project/delete */
export async function postProjectDelete(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  body: API.postProjectDeleteParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data?: API.postProjectDeleteModel }>('/project/delete', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
