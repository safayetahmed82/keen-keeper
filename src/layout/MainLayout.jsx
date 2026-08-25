import React from 'react'
import Navbar from '../components/shared/Navbar'
import { Outlet } from 'react-router'
import Footer from '../components/shared/Footer'
import Banner from '../components/homepage/Banner.jsx'
import AllFriends from '../components/homepage/AllFriends.jsx.jsx'

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
        <Navbar></Navbar>
         <main className="flex-grow">
        <Outlet></Outlet>
        </main>
        <Footer></Footer>
    </div>
  )
}

export default MainLayout