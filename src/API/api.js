import dayjs from 'dayjs';
import { get, post } from '../utils/http';
import { DayEnum } from '../utils/data';

// 获取群角色列表
export const getGroupRole = (params) => {
  let bodyStr = '';
  for (let k in params) {
    bodyStr += k + '=' + params[k] + '&';
  }
  return get(`/project/depart/group_role/list/v2?${bodyStr}`);
};

// 获取表头数据
export const getTitleList = (params) => {
  let bodyStr = '';
  for (let k in params) {
    bodyStr += k + '=' + params[k] + '&';
  }
  return get(`/project/report/card/get/v2?${bodyStr}`);
};

// 获取表头数据
export const getMessageUUid = (params) => {
  let bodyStr = '';
  for (let k in params) {
    bodyStr += k + '=' + params[k] + '&';
  }
  return get(`/project/report/card/get/by/uuid?${bodyStr}`);
};

// 获取列表内容数据
export const getContentList = (params) => {
  let bodyStr = '';
  for (let k in params) {
    bodyStr += k + '=' + params[k] + '&';
  }
  return get(`/project/task/worklog/contents/get?${bodyStr}`);
};

// 发送工时模块项目列表
export const postWorkTimeList = (params) => {
  console.log(params, "paramsparams")
  return post('/project/list/v5', params);
};

// 提交日报、周报
export const postListData = (params) => {
  return post('/project/report/card/create/v2', params);
};

// 工时快速填报
export const createWorKlog = (params) => {
  return post('/project/task/worklog/fast/create', params);
};

// 工时快速获取
export const getWorKlog = (params) => {
  return post('/project/task/worklog/fast/get', params);
};

// 获取项目专业列表
export const getMajorList = (params) => {
  let bodyStr = '';
  for (let k in params) {
    bodyStr += k + '=' + params[k] + '&';
  }
  return get(`/project/task/worklog/nodes_phases/get/v2?${bodyStr}`);
};

// 获取项目阶段列表
export const getPhaseList = (params) => {
  let bodyStr = '';
  for (let k in params) {
    bodyStr += k + '=' + params[k] + '&';
  }
  return get(`/project/task/worklog/nodes_phases/get/v2?${bodyStr}`);
};

// 获取模块列表
export const getModuleList = (params) => {
  let bodyStr = '';
  for (let k in params) {
    bodyStr += k + '=' + params[k] + '&';
  }
  return get(`/project/task/worklog/tags/get/v2?${bodyStr}`);
};

// 工时订阅
export const subWorKlog = (params) => {
  return post('/project/worklog/subscribe/create', params);
};

// 工时订阅删除
export const delSubWorKlog = (params) => {
  return post('/project/worklog/subscribe/delete', params);
};

// 工时订阅获取
export const getSubWorKlog = (params) => {
  return post('/project/worklog/subscribe/get', params);
};

export const getAllNetWorkTime = async (day = DayEnum.today) => {
  const currentTime = await post('/project/worklog/subscribe/get', {}).then((res) => {
    return dayjs(res.date);
  });
  if (day === DayEnum.today) {
    return {
      netWorkChinaDate: currentTime.format('YYYY年M月D日'),
      netWorkChinaSecond: currentTime.format('YYYY年M月D日 HH:mm:ss'),
      netWorkaDate: currentTime.format('YYYY-MM-DD'),
      netWorkSecond: currentTime.format('YYYY-MM-DD HH:mm:ss'),
    }
  } else {
    return {
      netWorkChinaDate: currentTime.subtract(1, 'day').format('YYYY年M月D日'),
      netWorkChinaSecond: currentTime.subtract(1, 'day').format('YYYY年M月D日 HH:mm:ss'),
      netWorkaDate: currentTime.subtract(1, 'day').format('YYYY-MM-DD'),
      netWorkSecond: currentTime.subtract(1, 'day').format('YYYY-MM-DD HH:mm:ss'),
    }
  }
};

// FIXME 这个应该全返回逐步替换成 getAllNetWorkTime
export const getNetWorkTime = async (day = DayEnum.today, isChina = false, showSecond = false) => {
  const currentTime = await post('/project/worklog/subscribe/get', {}).then((res) => {
    return dayjs(res.date);
  });
  console.log(currentTime, "currentTimecurrentTimecurrentTime")
  if (day === DayEnum.today) {
    if (showSecond) {
      return currentTime.format(isChina ? 'YYYY年M月D日 HH:mm:ss' : 'YYYY-MM-DD HH:mm:ss');
    } else {
      return currentTime.format(isChina ? 'YYYY年M月D日' : 'YYYY-MM-DD');
    }
  } else {
    if (showSecond) {
      return currentTime.subtract(1, 'day').format(isChina ? 'YYYY年M月D日 HH:mm:ss' : 'YYYY-MM-DD HH:mm:ss');
    } else {
      return currentTime.subtract(1, 'day').format(isChina ? 'YYYY年M月D日' : 'YYYY-MM-DD');
    }
  }
};
