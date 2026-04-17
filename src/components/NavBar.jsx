import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

const NavBar = () => {
    const [user, setUser] = useState(null)
    const location = useLocation()

    useEffect(() => {
        const storedUser = localStorage.getItem("user")
        if (storedUser) {
            setUser(JSON.parse(storedUser))
        }
    }, [])

    const getTitle = () => {
        if (location.pathname.includes("/products/add")) {
            return "Product / Add"
        }
        if (location.pathname.includes("/products/edit")) {
            return "Product / Edit"
        }
        return "Products"
    }

    return (
        <nav className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 px-4 sm:px-6 lg:px-8 py-3 bg-white">

            {/* Title */}
            <div>
                <h2 className="font-semibold text-base sm:text-lg">
                    {getTitle()}
                </h2>
            </div>

            {/* User */}
            <div className="flex items-center gap-3 sm:gap-4 self-end sm:self-auto">

                <img
                    src={user?.profile_image_url || "/assets/img/back-g-img.jpg"}
                    alt="User profile"
                    className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover"
                />

                <div className="leading-tight">
                    <p className="font-semibold text-sm sm:text-base">
                        {user?.user_name || "USER"}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500">
                        Admin
                    </p>
                </div>

            </div>

        </nav>
    )
}

export default NavBar