import dayjs from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';
import { DayEnum } from './data';
import { message } from 'antd';

dayjs.extend(isBetween);

export const getLastPath = (location) => {
  const { pathname } = location;
  return pathname ? pathname.split('/').at(-1) : '';
};

export const getCreateAt = (day, isChina = false) => {
  if (day === DayEnum.today) {
    return isChina ? dayjs().format('YYYY年M月D日') : dayjs().format('YYYY-MM-DD');
  } else {
    return isChina
      ? dayjs().subtract(1, 'd').format('YYYY年M月D日')
      : dayjs().subtract(1, 'd').format('YYYY-MM-DD');
  }
};

// 星期几
export const getDay = (date) => {
  const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  const day = dayjs(date).day();

  return days[day];
};

// export function getWeekOfMonth1(str) {
//   function getWeekFromDate(date) {
//     // 将字符串转为标准时间格式
//     let w = date.getDay(); //周几
//     if (w === 0) {
//       w = 7;
//     }
//     let week = Math.ceil((date.getDate() + 6 - w) / 7) - 1;
//     return week;
//   }
//   // 将字符串转为标准时间格式
//   let str2 = Date.parse(str);
//   let date = new Date(str2);
//   let month = date.getMonth() + 1;
//   let week = getWeekFromDate(date);
//   if (week === 0) {
//     //第0周归于上月的最后一周
//     month = date.getMonth();
//     let dateLast = new Date();
//     let dayLast = new Date(dateLast.getFullYear(), dateLast.getMonth(), 0).getDate();
//     let timestamp = new Date(new Date().getFullYear(), new Date().getMonth() - 1, dayLast);
//     week = getWeekFromDate(new Date(timestamp));
//   }
//   let time = month + '月第' + week + '周';
//   return time;
// }
export function getWeekOfMonth(d) {
  let date = new Date(d);
  let week = date.getDay();
  // let day = date.getDate();
  if (week === 0) {
    week = 7;
  }
  if (week !== 7) {
    date = date.setDate(date.getDate() + (7 - week));
    date = new Date(date);
  }

  let config = {
    getMonth: date.getMonth() + 1,
    getYear: date.getFullYear(),
    getWeek: Math.ceil(date.getDate() / 7),
  };

  return config.getMonth + '月' + ' ' + '第' + config.getWeek + '周';
}
export const getIsCurrentWeek = (date, currentNetworkTime) => {
  const currentWeekStart = dayjs(currentNetworkTime).startOf('week').add(1, 'day');
  const currentWeekEnd = dayjs(currentNetworkTime).endOf('week').add(1, 'day');
  const _isCurrentWeek = dayjs(date).isBetween(currentWeekStart, currentWeekEnd, 'day', '[]');

  return _isCurrentWeek;
};

// 给定一个日期，返回这个日期内所属的一周范围
// export const getRangeDayOfWeek = (date, currentNetworkTime) => {
//   console.log(date, currentNetworkTime, 'currentNetworkTimecurrentNetworkTime', dayjs(date).startOf('week'), dayjs(date).startOf('week').add(1, 'd'))
//   const isCurrentWeek = getIsCurrentWeek(date, currentNetworkTime);
//   console.log(date, currentNetworkTime, isCurrentWeek, 'currentNetworkTimecurrentNetworkTime', dayjs(date).startOf('week'), dayjs(date).startOf('week').add(1, 'd'))
//   if (isCurrentWeek) {
//     const time = dayjs(date).startOf('week').add(1, 'd');

//     return [time.format('YYYY-MM-DD'), currentNetworkTime];
//   } else {
//     const startTime = dayjs(date).subtract(1, 'day').startOf('week').add(1, 'day');

//     return [startTime.format('YYYY-MM-DD'), startTime.add(6, 'day').format('YYYY-MM-DD')];
//   }
// };

export const getRangeDayOfWeek = (date, currentNetworkTime) => {
  if (date === currentNetworkTime) {
    const currentWeekStart = dayjs(currentNetworkTime).startOf('week')
    // const currentWeekEnd = dayjs(currentNetworkTime).endOf('week')
    return [currentWeekStart.format('YYYY-MM-DD'), currentNetworkTime]
  } else {
    const dateWeekStart = dayjs(date).startOf('week')
    const dateWeekEnd = dayjs(date).endOf('week')
    const endTime = dateWeekEnd.isAfter(dayjs(currentNetworkTime)) ?
      currentNetworkTime : dateWeekEnd.format('YYYY-MM-DD');

    return [dateWeekStart.format('YYYY-MM-DD'), endTime]
  }
}

// 当前时间是否在【周一，周三】之间
export const isWithinWeek = () => {
  const monday = dayjs().startOf('week').add(1, 'day');
  const thesday = monday.add(2, 'day');

  return dayjs().isBetween(monday, thesday, 'day', '[]');
};

export const formatDate = (date) => {
  return dayjs(date).format('YYYY-MM-DD');
};

export const getDateWithHms = (date) => {
  if (date) {
    return dayjs(date).format('YYYY-MM-DD HH:mm:ss');
  } else {
    return dayjs().format('YYYY-MM-DD HH:mm:ss');
  }
};

// group_id, name
export const getUrlSearchParams = (arr) => {
  const params = new URLSearchParams(window.location.search);
  return arr.reduce((memo, field) => {
    memo[field] = params.get(field);

    return memo;
  }, {});
};

export const formatTableSelectData = (data) => {
  return data.map((item) => ({
    ...item,
    selectOptions: {
      log_catetory: [],
      taskid: [],
      module: [],
      node_phase: [],
      major_name: [],
      projectrole: [],
      title: [],
      if_same: [],
    },
  }));
};

export const validateData = (data, beforeValidate) => {
  if (!beforeValidate()) {
    return false;
  }
  for (let item of data) {
    if (!item.taskid) {
      message.error('请填写项目名称');
      return false;
    }
    // if (!item.log_category) {
    //   message.error('请填写成果计划');
    //   return false;
    // }
    if (!item.work_category) {
      message.error('请填写工作种类');
      return false;
    }
    if (!item.node_phase) {
      message.error('请填写项目阶段');
      return false;
    }
    if (!item.major_name) {
      message.error('请填写项目专业');
      return false;
    }
    if (!item.projectrole) {
      message.error('请填写角色');
      return false;
    }
    if (!item.innernumber) {
      message.error('请填写工时');
      return false;
    }
  }
  return true;
};

export function getInformationMenu() {
  const token = JSON.parse(localStorage.getItem('token') || '{}');
  return JSON.parse(localStorage.getItem(`${token.uid}_informationMenu`) || '{}');
}

export function setInformationMenu(obj) {
  const token = JSON.parse(localStorage.getItem('token') || '{}');
  return localStorage.setItem(`${token.uid}_informationMenu`, JSON.stringify(obj));
}

export const useDebounce = (func, delay) => {
  let timeout;
  return (...param) => {
    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(() => {
      func(...param);
    }, delay);
  };
};
