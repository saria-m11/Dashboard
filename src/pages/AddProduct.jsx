import React, { useState } from 'react'
import Add_Edit from '../components/Add_Edit'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const AddProduct = () => {
    const navigate = useNavigate()

    const [data, setData] = useState({
        name: "",
        price: "",
        image: null,
        preview: null
    })

    const inputs = [
        { label: "Product Name", name: "name", type: "text" },
        { label: "Price", name: "price", type: "text" }
    ]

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

        axios.post("https://vica.website/api/items", formData, {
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
            title="Add Product"
            inputs={inputs}
            handleChange={handleChange}
            handleSubmit={handleSubmit}
            data={data}
        />
    )
}

export default AddProduct