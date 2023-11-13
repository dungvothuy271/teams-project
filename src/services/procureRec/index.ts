// @ts-ignore
/* eslint-disable */
import { request } from 'src/utils/http';

/** 可选择视图列表返回 GET /api/procureRec/view/list */
export async function getViewList(options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data?: API.GetViewListModel[] }>('/procureRec/view/list', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    ...(options || {}),
  });
}

/** 获取项目可自定义筛选选项 GET /api/procureRec/filter/list */
export async function getFilterList(options?: { [key: string]: any }) {
  return request<API.ResponseModel & { data?: API.GetFilterListModel[] }>(
    '/procureRec/filter/list',
    {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      ...(options || {}),
    },
  );
}

/** 创建或修改视图 POST /procureRec/view/addOrUpdate */
export async function postViewAddOrUpdate(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  body: API.postViewAddOrUpdateParams,
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel>('/procureRec/view/addOrUpdate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除视图 POST /api/procureRec/view/del */
export async function postViewDelete(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  body: { view_id: number },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel>('/procureRec/view/del', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除视图 POST /api/procureRec/filter/search */
export async function postSearchProject(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  body: API.postSearchProjectParams,
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & { data?: API.ResponsePageModel & { res?: API.postSearchProjectModel[] } }
  >('/procureRec/filter/search', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 项目立项信息获取
 POST /api/procureRec/approval/data */
export async function postApprovalData(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  body: { project_code: string },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data?: API.GetProjectApprovalDataResp }>(
    '/procureRec/approval/data',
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

/** 项目进度信息获取
 POST /api/procureRec/schedule/data */
export async function postScheduleData(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  body: { project_code: string },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data?: API.GetProjectScheduleDataResp }>(
    '/procureRec/schedule/data',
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

/** 项目合同信息获取
 POST /api/procureRec/contract/data */
export async function postContractData(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  body: { project_code: string },
  options?: { [key: string]: any },
) {
  return request<API.ResponseModel & { data?: API.CmContract }>('/procureRec/contract/data', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
