import { Route, Routes } from 'react-router-dom';
import { routes as routeList } from './app-router';
import React, { Suspense } from 'react';
import { type IRoutes } from 'src/index.d';
import { Spin } from 'antd';

export default function AppRouter({ routes }: { routes?: IRoutes }) {
  // 包含layOut路由，首页，错误页面，登录页面
  //请求页面路径需要验证 && 没有登录 -> 跳转登录页 ， 后续考虑登录后是否自动跳转被拦截路径
  const RouteNav = (param: IRoutes) => {
    return param.map((item) => {
      // console.log({ item });
      const { element, lazyComponent: LazyComponent, props, path } = item;
      if (element) {
        return (
          <Route key={item.path || item.key} element={item.element} {...(path ? { path } : {})}>
            {item?.child && RouteNav(item.child)}
          </Route>
        );
      }

      return (
        <Route
          key={item.path || item.key}
          {...(path ? { path } : {})}
          element={
            <Suspense
              fallback={
                <Spin tip="页面加载中" spinning={true} size="large">
                  <div
                    style={{ width: '100%', height: 'calc(100vh - 200px)', padding: '24px' }}
                  ></div>
                </Spin>
              }
            >
              <LazyComponent {...props}></LazyComponent>
            </Suspense>
          }
        >
          {item?.child && RouteNav(item.child)}
        </Route>
      );
    });
  };
  return <Routes>{RouteNav(routeList || [])}</Routes>;
}
