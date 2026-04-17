import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import SideBar from '../components/SideBar'

const Home = () => {
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem("token")

        if (!token) {
            navigate("/")
        }
    }, [])

    return (
        <div className="flex min-h-screen bg-[#F5F6FA]">

            {/* Sidebar */}
            <SideBar />

            {/* Main Content */}
            <div className="flex-1 w-full lg:ml-64 transition-all">

                {/* Navbar */}
                <NavBar />

                {/* Page Content */}
                <div className="p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </div>

            </div>
        </div>
    )
}

export default Home