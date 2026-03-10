import React from 'react'
import Navbar from '../Components/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer'
import GlobalBackground from '../Components/GlobalBackground'

const HomeLayout = () => {
  return (
    <>
      <GlobalBackground />
      <div>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
      </div>
    </>
  )
}

export default HomeLayout
