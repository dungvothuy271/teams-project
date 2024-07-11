// @ts-ignore
/* eslint-disable */
import { request } from 'src/utils/http';

/** 首页工时 POST /statistics/task/worklog/show/incalendar */
export async function postWorklogShowInCalendar(
  body: API.postWorklogShowInCalendarParams,
  options?: { [key: string]: any },
) {
  return request<
    API.ResponseModel & {
      data?: API.ResponsePageModel & { res?: API.postWorklogShowInCalendarModel[] };
    }
  >('/statistics/task/worklog/show/incalendar', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
