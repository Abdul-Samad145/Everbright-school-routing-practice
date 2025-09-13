import { Outlet } from "react-router-dom"
import React from "react"
import "./Layout1.css"

function Layout1(){
    return (
        <div className="layout1">
        <Outlet />
        </div>  
    )
}

export default Layout1;