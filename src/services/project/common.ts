// @ts-ignore
/* eslint-disable */
import { request } from 'src/utils/http';

/** 获取用户列表 GET /api/calcu/get_user_list */
export async function getUserList(body: API.getUserListParams, options?: { [key: string]: any }) {
  return request<
    API.ResponseModel & { data?: API.ResponsePageModel & { res?: API.getUserListModel[] } }
  >('/calcu/get_user_list', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    params: body,
    ...(options || {}),
  });
}
