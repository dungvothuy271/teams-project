import React from 'react';
import Home from '../../page/home';
// import ErrPage from '../..//pages/error';
// import Day from '../../form/day';
import Day from '../../page/day';
import Week from '../../page/week';
import Detail from '../../page/detail';
import ProjectList from '../../page/Project/List';
import ProjectDetail from 'src/page/Project/Detail';
import HeaderLayout from 'src/components/HeaderLayout';
import ProjectInformation from 'src/page/Backlog';
import TodoList from 'src/page/TodoList';

export const routes = [
  {
    path: '/',
    auth: false,
    element: <Home />,
  },
  {
    path: '/day',
    element: <Day />,
  },
  {
    path: '/week',
    element: <Week />,
  },
  {
    path: '/detail',
    element: <Detail />,
  },
  {
    path: '/backlog',
    element: <ProjectInformation />,
  },
  {
    path: '/projectList',
    element: (
      <HeaderLayout>
        <ProjectList />
      </HeaderLayout>
    ),
  },
  {
    path: '/projectDetail',
    element: (
      <HeaderLayout>
        <ProjectDetail />
      </HeaderLayout>
    ),
  },
  {
    path: '/projectAdd',
    element: (
      <HeaderLayout>
        <ProjectDetail />
      </HeaderLayout>
    ),
  },
  {
    path: '/projectEdit',
    element: (
      <HeaderLayout>
        <ProjectDetail />
      </HeaderLayout>
    ),
  },
  {
    path: '/projectCopy',
    element: (
      <HeaderLayout>
        <ProjectDetail />
      </HeaderLayout>
    ),
  },
  {
    path: '/todoList',
    element: <TodoList />,
  },
  // {
  //   path: '/login',
  //   auth: false,
  //   element: <Login />,
  // },
  // {
  //   path: '/errPage',
  //   auth: false,
  //   element: <ErrPage />,
  // },
  // {
  //   path: '/*',
  //   auth: false,
  //   element: <Navigate to="/errPage" replace={true}></Navigate>,
  // },
];
