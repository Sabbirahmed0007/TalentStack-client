import React from 'react';
import { createBrowserRouter } from 'react-router';
import MainLayout from '../Layouts/MainLayout';
import Home from '../Pages/Home';
import Login from '../Pages/Login/Login';
import Register from '../Pages/Register/Register';
import ErrorPage from '../Pages/ErrorPage';
import AddJob from '../Pages/AddJob';

const Router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout></MainLayout>,
        errorElement:<ErrorPage></ErrorPage>,
        children: [
            {
                path: '/',
                element:<Home></Home>
            },
            {
                path: '/register',
                element:<Register></Register>
            },
            {
                path: 'login',
                element:<Login></Login>
            },
            {
                path: '/add-job',
                element:<AddJob></AddJob>
            }
        ]
    }
]) 

export default Router;