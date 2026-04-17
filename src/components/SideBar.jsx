import React, { useState } from 'react'
import { AiOutlinePoweroff } from 'react-icons/ai'
import { FaTableCellsLarge } from 'react-icons/fa6'
import { RiDashboard3Line } from 'react-icons/ri'
import { FiMenu, FiX } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import Modes from './Modes'

const SideBar = () => {
    const [ShowLogout, setLogout] = useState(false)
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

    const handleLogout = () => {
        localStorage.removeItem("token")
        setLogout(false)
        navigate("/")
    }

    return (
        <>

            {/* زر الموبايل */}
            <button
                className="lg:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded shadow cursor-pointer hover:scale-105 transition"
                onClick={() => setOpen(!open)}
            >
                {open ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>

            {/* Overlay للموبايل */}
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <div
                className={`
                    fixed top-0 left-0 h-screen w-64 bg-white text-black z-50
                    transform transition-transform duration-300
                    ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
                `}
            >

                <div className="text-center mt-6">
                    <h1 className="text-2xl font-extrabold">
                        <span className="text-blue-600">Dash</span>Stack
                    </h1>
                </div>

                <div className="h-full flex flex-col justify-between pt-12 pb-12 px-4">

                    {/* الروابط */}
                    <div className="flex flex-col">

                        <Link
                            to="/"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2 py-3 px-3 rounded hover:bg-blue-600 hover:text-white transition"
                        >
                            <RiDashboard3Line className="w-5 h-5" />
                            Dashboard
                        </Link>

                        <Link
                            to="/products"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-2 mt-3 py-3 px-3 rounded hover:bg-blue-600 hover:text-white transition"
                        >
                            <FaTableCellsLarge className="w-5 h-5" />
                            Products
                        </Link>

                    </div>

                    {/* Logout */}
                    <div>
                        <button
                            onClick={() => setLogout(true)}
                            className="flex items-center gap-2 w-full py-[20%] px-3 rounded hover:text-blue-600 cursor-pointer hover:scale-105 transition "
                        >
                            <AiOutlinePoweroff className="w-5 h-5" />
                            Logout
                        </button>
                    </div>

                </div>
            </div>

            {/* Modal */}
            {ShowLogout && (
                <Modes
                    title="Are you sure you want to Logout?"
                    noClose={() => setLogout(false)}
                    onConfirm={handleLogout}
                />
            )}
        </>
    )
}

export default SideBar