import dayjs from 'dayjs';
import { DayEnum } from './data';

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
  const days = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  const day = dayjs(date).day();

  return days[day];
};

// group_id, name
export const getUrlSearchParams = (arr) => {
  const params = new URLSearchParams(window.location.search);
  return arr.reduce((memo, field) => {
    memo[field] = params.get(field);

    return memo;
  }, {});
};
