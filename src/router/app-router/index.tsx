import React, { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import ProjectLayout from 'src/components/ProjectLayout';
import type { IRoutes } from 'src/index.d.ts';
import ProjectManagementHeader from 'src/page/ProjectManagement/components/Header';

export const routes: IRoutes = [
  {
    path: '/',
    auth: false,
    // lazyComponent: lazy(() => import(`src/page/home`)),
    element: <Navigate to="/projectList" replace></Navigate>,
  },
  {
    path: '/day',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/day`)),
  },
  {
    path: '/checkList',
    auth: false,
    lazyComponent: lazy(() => import(/* webpackChunkName:"checkList" */ `src/page/CheckList`)),
  },
  {
    path: '/todoList',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/TodoList`)),
  },
  {
    path: '/insertTodoList/:name',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/BidTodoList`)),
  },
  {
    path: '/bidTodoList/:name',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/BidTodoList`)),
  },
  {
    path: '/todoListH5',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/todoListH5`)),
  },
  {
    path: '/week',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/week`)),
  },
  {
    path: '/detail',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/detail`)),
  },
  {
    path: '/backlog',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/Backlog`)),
  },
  {
    key: 'project',
    auth: false,
    element: <ProjectLayout type="project"></ProjectLayout>,
    child: [
      {
        path: '/projectList',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/List`)),
      },
      {
        path: '/projectDetail',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/Detail`)),
      },
      {
        path: '/projectAdd',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/Detail`)),
      },
      {
        path: '/projectEdit',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/Detail`)),
      },
      {
        path: '/projectCopy',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/Detail`)),
      },
    ],
  },
  {
    path: '/worklog',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/Worklog`)),
  },
  {
    key: 'cooperate',
    auth: false,
    element: <ProjectLayout type="cooperate"></ProjectLayout>,
    child: [
      {
        path: '/cooperateList',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/List`)),
      },
      {
        path: '/cooperateDetail',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/Detail`)),
      },
      {
        path: '/cooperateAdd',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/Detail`)),
      },
      {
        path: '/cooperateEdit',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/Detail`)),
      },
      {
        path: '/cooperateCopy',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/Project/Detail`)),
      },
    ],
  },
  {
    key: 'ProjectManagement',
    element: <ProjectManagementHeader></ProjectManagementHeader>,
    auth: false,
    child: [
      {
        path: '/projectManagement/home',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/ProjectManagement/Home`)),
      },
      {
        path: '/projectManagement/projectLibrary',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/ProjectManagement/ProjectLibrary`)),
      },
    ],
  },
  {
    key: 'ProjectManagementProject',
    element: <ProjectManagementHeader type="project"></ProjectManagementHeader>,
    auth: false,
    child: [
      {
        path: '/projectManagement/project/home',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/ProjectManagement/ProjectHome`)),
      },
      {
        path: '/projectManagement/project/managementProcess',
        auth: false,
        lazyComponent: lazy(() => import(`src/page/ProjectManagement/ProjectManagementProcess`)),
      },
    ],
  },
  {
    path: '/folder',
    auth: false,
    lazyComponent: lazy(() => import(`src/page/ApplicationLoad`)),
  },
];
