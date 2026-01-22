import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import './App.css';
import Head from './components/Head';
import Sidebar from './components/Sidebar';
import MainContainer from './components/MainContainer';
import Watchpage from './components/Watchpage';

const AppLayout = () => {
  return (
    <>
      <Head />
      <div className="flex">
        <Sidebar />
        <Outlet />
      </div>
    </>
  );
};

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <MainContainer />,
      },
      {
        path: 'watch',
        element: <Watchpage />,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={appRouter} />;
};

export default App;