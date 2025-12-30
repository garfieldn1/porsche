import React from "react";
import { useRoutes } from "react-router-dom";
import Home from "./pages/home/Home";
import Carspage from "./pages/Carspage/Carspage"

export const Routes = () => {
    const PublicRoute = [
        {
            children: [
                { path: "/", element: <Home /> },
                { path: "/carpage", element: <Carspage /> },
            ],
        },
    ];

    return useRoutes(PublicRoute);
};
