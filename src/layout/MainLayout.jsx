import React from 'react'
import Navbar from '../components/shared/Navbar'
import { Outlet } from 'react-router'
import Footer from '../components/shared/Footer'
import Banner from '../components/homepage/Banner.jsx'
import AllFriends from '../components/homepage/AllFriends.jsx.jsx'

const MainLayout = () => {
  return (
    <div>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}

export default MainLayout