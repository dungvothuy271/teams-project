import type { AxiosRequestConfig } from 'axios';
import requestBase from './config';

interface IRequest {
  <T = any>(url: string, opts: AxiosRequestConfig): Promise<T>; // getResponse 默认是 false， 因此不提供该参数时，只返回 data
  <T = any>(url: string): Promise<T>; // 不提供 opts 时，默认使用 'GET' method，并且默认返回 data
}
/* 统一封装get请求 */
export const get = (url: string, params?: any, config?: any): Promise<any> => {
  return new Promise((resolve, reject) => {
    requestBase({
      method: 'get',
      url,
      params,
      ...config,
    })
      .then((response) => {
        resolve(response);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

/* 统一封装post请求  */
export const post = (url: string, data?: any, config?: any): Promise<any> => {
  return new Promise((resolve, reject) => {
    requestBase({
      method: 'post',
      url,
      data,
      ...config,
    })
      .then((response) => {
        resolve(response);
      })
      .catch((error) => {
        reject(error);
      });
  });
};

export const request: IRequest = (url: string, opts: any = { method: 'GET' }) => {
  return new Promise((resolve, reject) => {
    // console.log({ opts });
    requestBase({
      ...opts,
      url,
    })
      .then((response) => {
        resolve(response);
      })
      .catch((error) => {
        reject(error);
      });
  });
};
