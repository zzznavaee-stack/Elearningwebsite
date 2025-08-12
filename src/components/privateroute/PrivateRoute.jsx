import React from "react"; 
import { useElearningWebContext } from "../../context/ElearningWebContext";
import { Navigate, Outlet } from "react-router-dom";
import Home from "../../pages/home/Home";

function PrivateRoute(){
const {isLogin}=useElearningWebContext();
return(
    <>
    {isLogin ? <Outlet/>: <Navigate to="/login"/> }
    </>
)
}
export default PrivateRoute;
