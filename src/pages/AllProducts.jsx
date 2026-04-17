import React, { useEffect, useState } from 'react'
import { FaRegEdit, FaTrashAlt } from 'react-icons/fa'
import Modes from '../components/Modes'
import axios from 'axios'
import { Link } from 'react-router-dom'

const AllProducts = () => {
    const [items, setItems] = useState([])
    const [shoeDelet, setDelet] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState(null)

    useEffect(() => {
        axios.get("https://vica.website/api/items", {
            headers: {
                Accept: "application/json",
                Authorization: localStorage.getItem("token")
            }
        })
        .then(res => setItems(res.data))
        .catch(err => console.log(err))
    }, [])

    const handleDelete = () => {
        axios.delete(`https://vica.website/api/items/${selectedProduct.id}`, {
            headers: {
                Accept: "application/json",
                Authorization: localStorage.getItem("token")
            }
        })
        .then(() => {
            setItems(prev => prev.filter(item => item.id !== selectedProduct.id))
            setDelet(false)
            setSelectedProduct(null)
        })
        .catch(err => console.log(err))
    }

    return (
        <>
            <div className='bg-[#F5F6FA] p-4 sm:p-6 lg:p-8'>

                {/* Header */}
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl sm:text-3xl font-bold">
                        Manage Products
                    </h1>

                    <Link
                        to="/products/add"
                        className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer hover:scale-105 transition"
                    >
                        + Products
                    </Link>
                </div>

                {/* Desktop Table */}
                <div className="mt-6 hidden md:block overflow-x-auto bg-white rounded-lg shadow">

                    <table className='w-full min-w-[600px]'>
                        <thead>
                            <tr className='border-b bg-gray-50'>
                                <th className='py-3 px-4'>#</th>
                                <th className='py-3 px-4'>Product Name</th>
                                <th className='py-3 px-4'>Price</th>
                                <th className='py-3 px-4'>Image</th>
                                <th className='py-3 px-4'>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {items.map(product => (
                                <tr key={product.id} className="text-center border-b hover:bg-gray-50">

                                    <td className="py-3 px-4">{product.id}</td>
                                    <td className="py-3 px-4">{product.name}</td>
                                    <td className="py-3 px-4">{product.price}</td>

                                    <td className="py-3 px-4">
                                        <img
                                            src={product.image_url}
                                            className="w-16 h-16 mx-auto object-contain"
                                        />
                                    </td>

                                    <td className="py-3 px-4">
                                        <div className="flex justify-around gap-2 border-gray-300 rounded-full border-2 p-1">

                                            <Link className='cursor-pointer hover:scale-105 transition' to={`/products/edit/${product.id}`}>
                                                <FaRegEdit />
                                            </Link>

                                            <button
                                                onClick={() => {
                                                    setSelectedProduct(product)
                                                    setDelet(true)
                                                }}
                                                className="text-red-600 cursor-pointer hover:scale-105 transition"
                                            >
                                                <FaTrashAlt />
                                            </button>

                                        </div>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

                {/* Mobile Cards (NEW UX) */}
                <div className="mt-6 space-y-4 md:hidden">

                    {items.map(product => (
                        <div
                            key={product.id}
                            className="bg-white rounded-lg shadow p-4 space-y-3"
                        >

                            <div className="flex justify-between">
                                <span className="font-semibold">ID</span>
                                <span>{product.id}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="font-semibold">Name</span>
                                <span>{product.name}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="font-semibold">Price</span>
                                <span>{product.price}</span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="font-semibold">Image</span>
                                <img
                                    src={product.image_url}
                                    className="w-14 h-14 object-cover rounded"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-2 border-gray-300 rounded-full border-2 p-1">

                                <Link
                                    to={`/products/edit/${product.id}`}
                                    className="text-gray-700 cursor-pointer hover:scale-105 transition"
                                >
                                    <FaRegEdit />
                                </Link>

                                <button
                                    onClick={() => {
                                        setSelectedProduct(product)
                                        setDelet(true)
                                    }}
                                    className="text-red-600 cursor-pointer hover:scale-105 transition"
                                >
                                    <FaTrashAlt />
                                </button>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

            {/* Modal */}
            {shoeDelet && (
                <Modes
                    title="Are you sure you want to delete the product?"
                    noClose={() => setDelet(false)}
                    onConfirm={handleDelete}
                />
            )}
        </>
    )
}

export default AllProducts