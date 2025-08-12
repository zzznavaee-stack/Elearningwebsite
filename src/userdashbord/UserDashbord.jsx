import React from 'react'
import Navbar from "../components/navbar/Navbar"
import styled from './userdashbord.module.css'
import { Link } from 'react-router-dom'
import Footer from '../components/footer/Footer'

function UserDashbord() {
  return (
    <>
    <Navbar/>
    <p2 className={styled.title}>
        دوره های من 
    </p2>
    <div className={styled.containar}>
    <div className={styled.wrapper}>
        <p>آموزش جاوااسکریپت</p>
        <Link to="/Course/1">مشاهده </Link>
    </div>
    <div className={styled.wrapper}>
        <p>آموزش ریکت</p>
        <Link to="/Course/2">مشاهده </Link>
    </div>
    <div className={styled.wrapper}>
       <p>آموزش پایتون</p>
        <Link to="/Course/3">مشاهده </Link>
    </div>
    </div>
 
    
    <Footer/>
    </>
  )
}

export default UserDashbord