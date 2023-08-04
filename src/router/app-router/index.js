// import { Navigate } from 'react-router-dom';
// import Layout from '../../layout';
import React from 'react';
import Home from '../../page/home';
// import ErrPage from '../..//pages/error';
// import Day from '../../form/day';
import Day from '../../page/day';
import Week from '../../page/week';
import Detail from '../../page/detail';
import ProjectList from '../../page/Project/List'
import HeaderLayout from 'src/components/HeaderLayout';
// import ProjectInformation from 'src/page/Backlog'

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
  // {
  //   path: '/backlog',
  //   element: <ProjectInformation />,
  // },
  {
    path: '/projectList',
    element: <HeaderLayout><ProjectList /></HeaderLayout>
  }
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
