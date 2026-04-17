import React, { useEffect, useState } from 'react'
import Add_Edit from '../components/Add_Edit'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const EditProduct = () => {
    const [data, setData] = useState({
        name: "",
        price: "",
        image: null,
        preview: null
    })

    const { id } = useParams()
    const navigate = useNavigate()

    const inputs = [
        { label: "Product Name", name: "name", type: "text" },
        { label: "Price", name: "price", type: "text" }
    ]

    // جلب البيانات
    useEffect(() => {
        axios.get(`https://vica.website/api/items/${id}`, {
            headers: {
                Accept: "application/json",
                Authorization: localStorage.getItem("token")
            }
        })
        .then(res => {
            setData({
                name: res.data.name,
                price: res.data.price,
                image: null,
                preview: res.data.image_url
            })
        })
        .catch(err => console.log(err))
    }, [id])

    const handleChange = (e) => {
        const { name, value, files } = e.target

        if (name === "image") {
            const file = files[0]

            setData(prev => ({
                ...prev,
                image: file,
                preview: URL.createObjectURL(file)
            }))
        } else {
            setData(prev => ({
                ...prev,
                [name]: value
            }))
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        const formData = new FormData()
        formData.append("name", data.name)
        formData.append("price", data.price)

        if (data.image) {
            formData.append("image", data.image)
        }

        formData.append("_method", "PUT")

        axios.post(`https://vica.website/api/items/${id}`, formData, {
            headers: {
                Accept: "application/json",
                Authorization: localStorage.getItem("token")
            }
        })
        .then(() => navigate("/products"))
        .catch(err => console.log(err))
    }

    return (
        <Add_Edit
            title="Edit Product"
            inputs={inputs}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            data={data}
        />
    )
}

export default EditProduct