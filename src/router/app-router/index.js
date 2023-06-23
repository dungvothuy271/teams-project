// import { Navigate } from 'react-router-dom';
// import Layout from '../../layout';
import Home from '../../page/home';
// import ErrPage from '../..//pages/error';
// import Day from '../../form/day';
import Day from '../../page/day';
import Week from '../../page/week';
import Detail from '../../page/detail';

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
