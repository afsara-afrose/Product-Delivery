import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import MaiLayout from "../Layout/MaiLayout";
import { Children } from "react";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import SendParcel from "../Pages/SendParcel/SendParcel";
import PrivateRoute from "./PrivateRoute";
import Map from "../Pages/Map/Map";
import AuthLayout from "../Layout/AuthLayout";

export const router = createBrowserRouter([
  {
    path: "/",
   element:<MaiLayout></MaiLayout>,
   children:[
    {
        path:'/',
        element:<Home></Home>
    },
    
    {
        path:'/send-parcel',
        element:<PrivateRoute><SendParcel></SendParcel></PrivateRoute>
    },
    {
        path:'/map-coverage',
        element:<Map></Map>
    }
   ]

  },
  {
    path:'/',
    Component:AuthLayout,
    children:[
        
    {
        path:'/login',
        element:<Login></Login>
    },
    {
        path:'/register',
        element:<Register></Register>
    },
        
    ]
    
    
  }

  
]);
